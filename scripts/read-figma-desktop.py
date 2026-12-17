#!/usr/bin/env python3
"""Read design evidence from the already-running Figma Desktop MCP server.

This does not change Codex configuration, Figma files, or authentication.
The desktop app must have the intended Figma file open.
"""

import argparse
import base64
import json
from pathlib import Path
import re
import urllib.request


TOOLS = ("get_metadata", "get_design_context", "get_screenshot", "get_variable_defs", "get_code_connect_map")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tool", choices=TOOLS)
    parser.add_argument("node", help="Figma node ID, for example 1531:9616")
    parser.add_argument("output", type=Path, help="Output file stem, without extension")
    args = parser.parse_args()
    if not re.fullmatch(r"\d+[:-]\d+", args.node):
        parser.error("A numeric Figma node ID is required")

    # Only contact the existing localhost service; no remote credentials are used.
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    session = None

    def send(body):
        nonlocal session
        headers = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream"}
        if session:
            headers["Mcp-Session-Id"] = session
        request = urllib.request.Request("http://127.0.0.1:3845/mcp", data=json.dumps(body).encode(), headers=headers)
        with opener.open(request, timeout=180) as response:
            session = response.headers.get("Mcp-Session-Id", session)
            if response.status == 202:
                return None
            if "text/event-stream" not in response.headers.get("Content-Type", ""):
                result = json.load(response)
            else:
                # Consume complete SSE events instead of waiting for stream closure.
                # Ignore progress notifications and return the matching RPC response.
                lines = []
                result = None
                for raw in response:
                    line = raw.decode("utf-8").rstrip("\r\n")
                    if line.startswith("data:"):
                        lines.append(line[5:].lstrip())
                    elif not line and lines:
                        event = json.loads("\n".join(lines))
                        lines = []
                        if event.get("id") == body.get("id"):
                            result = event
                            break
                if result is None:
                    raise RuntimeError("Figma closed the stream without an RPC response")
        if "error" in result:
            raise RuntimeError(json.dumps(result["error"], ensure_ascii=False))
        return result["result"]

    send({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {
        "protocolVersion": "2024-11-05", "capabilities": {},
        "clientInfo": {"name": "suke-design-readonly", "version": "1.0.0"}}})
    send({"jsonrpc": "2.0", "method": "notifications/initialized"})
    arguments = {"nodeId": args.node.replace("-", ":")}
    if args.tool not in ("get_screenshot", "get_code_connect_map"):
        arguments.update(clientLanguages="typescript,html,css", clientFrameworks="vue")
    if args.tool == "get_design_context":
        arguments.update(artifactType="WEB_PAGE_OR_APP_SCREEN", taskType="CREATE_ARTIFACT")
    result = send({"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {
        "name": args.tool, "arguments": arguments}})

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.with_suffix(".json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    texts, images = [], []
    for index, block in enumerate(result.get("content", [])):
        if block.get("type") == "text":
            texts.append(block["text"])
        elif block.get("type") == "image":
            extension = {"image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp"}[block["mimeType"]]
            suffix = "-" + str(index) if images else ""
            path = args.output.parent / (args.output.stem + suffix + extension)
            path.write_bytes(base64.b64decode(block["data"]))
            images.append(str(path))
    args.output.with_suffix(".md").write_text("\n\n".join(texts), encoding="utf-8")
    print(json.dumps({"tool": args.tool, "node": args.node, "textChars": sum(map(len, texts)),
                      "images": images, "isError": result.get("isError", False)}, ensure_ascii=False))
    if result.get("isError"):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
