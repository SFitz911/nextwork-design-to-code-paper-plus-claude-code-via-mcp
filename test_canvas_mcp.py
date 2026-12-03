import json, subprocess, sys, tempfile, os
d = tempfile.mkdtemp(); p = subprocess.Popen([sys.executable, "canvas_mcp.py", d], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
def rpc(i, method, params=None):
    p.stdin.write(json.dumps({"jsonrpc": "2.0", "id": i, "method": method, "params": params or {}}) + "\n"); p.stdin.flush(); return json.loads(p.stdout.readline())["result"]
assert rpc(1, "initialize", {"protocolVersion": "2025-03-26"})["serverInfo"]["name"] == "canvas"
assert {t["name"] for t in rpc(2, "tools/list")["tools"]} >= {"canvas_get", "canvas_add", "canvas_screenshot"}
call = lambda n, a: rpc(3, "tools/call", {"name": n, "arguments": a})
call("canvas_add", {"id": "root", "tag": "div", "style": "background:#eee;padding:20px;width:600px"})
call("canvas_add", {"id": "h", "tag": "h1", "parent": "root", "text": "Hello <b>"})
assert call("canvas_add", {"id": "h", "tag": "h1"})["isError"], "duplicate ids are refused"
assert call("canvas_add", {"id": "x", "tag": "script"})["isError"], "unsafe tags are refused"
call("canvas_update", {"id": "h", "style": "color:red"})
html = open(os.path.join(d, "canvas.html")).read(); assert 'data-id="h"' in html and "&lt;b&gt;" in html and "color:red" in html
img = call("canvas_screenshot", {"width": 700, "height": 300})["content"][0]; assert img["type"] == "image" and len(img["data"]) > 500
assert "removed 2" in call("canvas_remove", {"id": "root"})["content"][0]["text"]
assert json.loads(call("canvas_get", {})["content"][0]["text"])["elements"] == []
p.stdin.close(); print("CANVAS MCP OK")
