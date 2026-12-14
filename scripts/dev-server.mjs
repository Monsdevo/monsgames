import { Readable } from "node:stream";
import { createReadStream } from "node:fs";
import http from "node:http";
import { stat, readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import worker from "./worker.mjs";
const publicRoot = resolve("dist/client");
const port = Number(process.env.PORT) || 4174;
const types = { ".mp4": "video/mp4", ".webm": "video/webm", ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".txt": "text/plain" };
const env = { ASSETS: { async fetch(request) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url).pathname); } catch { return new Response("Bad request", { status: 400 }); }
  const file = resolve(publicRoot, "." + pathname);
  if (!file.startsWith(publicRoot + sep)) return new Response("Not found", { status: 404 });
  try {
    if ([".mp4", ".webm"].includes(extname(file))) {
      const { size } = await stat(file);
      const range = request.headers.get("range")?.match(/^bytes=(\d+)-(\d*)$/);
      const start = range ? Number(range[1]) : 0;
      const end = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
      const headers = { "Content-Type": types[extname(file)], "Accept-Ranges": "bytes", "Content-Length": String(end - start + 1) };
      if (range) headers["Content-Range"] = "bytes " + start + "-" + end + "/" + size;
      const body = request.method === "HEAD" ? null : Readable.toWeb(createReadStream(file, { start, end }));
      return new Response(body, { status: range ? 206 : 200, headers });
    }
    const content = await readFile(file);
    return new Response(request.method === "HEAD" ? null : content, { headers: { "Content-Type": types[extname(file)] || "application/octet-stream" } });
  } catch { return new Response("Not found", { status: 404 }); }
} } };
http.createServer(async (req, res) => {
  try {
    const request = new Request(new URL(req.url, `http://127.0.0.1:${port}`), { method: req.method, headers: req.headers });
    const response = await worker.fetch(request, env);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) Readable.fromWeb(response.body).on("error", () => res.destroy()).pipe(res);
    else res.end();
  } catch { res.writeHead(500); res.end("Unable to load page"); }
}).listen(port, "127.0.0.1", () => console.log(`Local: http://127.0.0.1:${port}/`));
