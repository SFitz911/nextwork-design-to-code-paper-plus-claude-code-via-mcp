#!/usr/bin/env python3
"""A tiny design canvas served over MCP (stdio, JSON-RPC, no SDK). Elements are stored in canvas.json and rendered to canvas.html.
Tools let a client read the canvas, add/update/remove elements, and take a screenshot to look at the result.
Usage: canvas_mcp.py <canvas-dir>"""
import base64, html, json, os, subprocess, sys, tempfile
D = sys.argv[1] if len(sys.argv) > 1 else "."
J, H = os.path.join(D, "canvas.json"), os.path.join(D, "canvas.html")
STYLE = "body{margin:0;font-family:system-ui,sans-serif}*{box-sizing:border-box}"

def load(): return json.load(open(J)) if os.path.exists(J) else {"title": "Untitled", "elements": []}
def save(c): json.dump(c, open(J, "w"), indent=1); open(H, "w").write(render(c))

def render(c):
    kids = {}
    for e in c["elements"]: kids.setdefault(e.get("parent"), []).append(e)
    def node(e):
        inner = html.escape(e.get("text", "")) + "".join(node(k) for k in kids.get(e["id"], []))
        return f'<{e["tag"]} data-id="{e["id"]}" style="{html.escape(e.get("style", ""), quote=True)}">{inner}</{e["tag"]}>'
    return f'<!doctype html><meta charset="utf-8"><title>{html.escape(c["title"])}</title><style>{STYLE}</style>' + "".join(node(e) for e in kids.get(None, []))

TAGS = {"div", "section", "header", "nav", "main", "aside", "h1", "h2", "h3", "p", "span", "ul", "li", "button", "table", "tr", "td", "th", "footer", "strong", "small"}
def find(c, i): return next((e for e in c["elements"] if e["id"] == i), None)

def shot(w=1280, h=900):
    save(load()); out = tempfile.mktemp(suffix=".png")
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", f"--window-size={w},{h}", f"--screenshot={out}", "file://" + os.path.abspath(H)], capture_output=True, timeout=60)
    return base64.b64encode(open(out, "rb").read()).decode()

def call(name, a):
    c = load()
    if name == "canvas_get": return [{"type": "text", "text": json.dumps(c)}]
    if name == "canvas_add":
        if find(c, a["id"]): raise ValueError(f"id {a['id']} already exists")
        if a["tag"] not in TAGS: raise ValueError(f"tag must be one of {sorted(TAGS)}")
        if a.get("parent") and not find(c, a["parent"]): raise ValueError(f"parent {a['parent']} not found")
        c["elements"].append({k: a[k] for k in ("id", "tag", "parent", "style", "text") if k in a}); save(c); return [{"type": "text", "text": f"added {a['id']}"}]
    if name == "canvas_update":
        e = find(c, a["id"]) or (_ for _ in ()).throw(ValueError(f"no element {a['id']}"))
        for k in ("style", "text"):
            if k in a: e[k] = a[k]
        save(c); return [{"type": "text", "text": f"updated {a['id']}"}]
    if name == "canvas_remove":
        ids = {a["id"]}; grew = True
        while grew: n = len(ids); ids |= {e["id"] for e in c["elements"] if e.get("parent") in ids}; grew = len(ids) != n
        c["elements"] = [e for e in c["elements"] if e["id"] not in ids]; save(c); return [{"type": "text", "text": f"removed {len(ids)} element(s)"}]
    if name == "canvas_title": c["title"] = a["title"]; save(c); return [{"type": "text", "text": "ok"}]
    if name == "canvas_screenshot": return [{"type": "image", "data": shot(a.get("width", 1280), a.get("height", 900)), "mimeType": "image/png"}]
    raise ValueError(f"unknown tool {name}")

S = lambda props, req: {"type": "object", "properties": props, "required": req}
STR = {"type": "string"}
TOOLS = [("canvas_get", "Return the whole canvas as JSON (title and element list).", S({}, [])),
         ("canvas_add", "Add an element. style is inline CSS; parent is another element's id (omit for top level).", S({"id": STR, "tag": STR, "parent": STR, "style": STR, "text": STR}, ["id", "tag"])),
         ("canvas_update", "Change an element's style and/or text by id.", S({"id": STR, "style": STR, "text": STR}, ["id"])),
         ("canvas_remove", "Remove an element and everything inside it.", S({"id": STR}, ["id"])),
         ("canvas_title", "Set the design file's title.", S({"title": STR}, ["title"])),
         ("canvas_screenshot", "Render the canvas in a browser and return a PNG so you can look at it.", S({"width": {"type": "integer"}, "height": {"type": "integer"}}, []))]

def handle(m):
    meth, i = m.get("method"), m.get("id")
    if meth == "initialize": return {"protocolVersion": m["params"].get("protocolVersion", "2025-03-26"), "capabilities": {"tools": {}}, "serverInfo": {"name": "canvas", "version": "0.1"}}
    if meth == "tools/list": return {"tools": [{"name": n, "description": d, "inputSchema": s} for n, d, s in TOOLS]}
    if meth == "tools/call":
        try: return {"content": call(m["params"]["name"], m["params"].get("arguments") or {})}
        except Exception as e: return {"content": [{"type": "text", "text": f"error: {e}"}], "isError": True}
    if meth == "ping": return {}
    return None if i is None else {"__error": {"code": -32601, "message": f"unknown method {meth}"}}

if __name__ == "__main__":
    os.makedirs(D, exist_ok=True)
    for line in sys.stdin:
        if not line.strip(): continue
        m = json.loads(line); r = handle(m)
        if m.get("id") is None: continue
        out = {"jsonrpc": "2.0", "id": m["id"]}; out.update({"error": r["__error"]} if r and "__error" in r else {"result": r})
        sys.stdout.write(json.dumps(out) + "\n"); sys.stdout.flush()
