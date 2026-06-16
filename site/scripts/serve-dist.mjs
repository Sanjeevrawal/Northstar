import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../dist");
const base = "/Northstar";
const host = "127.0.0.1";
const port = Number(process.argv[2] ?? process.env.PORT ?? 4321);

const types = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".xml", "application/xml; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".png", "image/png"],
  [".webp", "image/webp"],
  [".svg", "image/svg+xml"]
]);

function notFound(res) {
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
}

function resolveFile(urlPath) {
  let pathname = decodeURIComponent(urlPath.split("?")[0] ?? "/");
  if (pathname === "/") {
    pathname = `${base}/`;
  }
  if (!pathname.startsWith(base)) {
    return null;
  }

  let relative = pathname.slice(base.length);
  if (!relative || relative.endsWith("/")) {
    relative = `${relative}index.html`;
  }

  const file = path.resolve(root, `.${relative}`);
  if (!file.startsWith(root)) {
    return null;
  }
  return file;
}

const server = createServer(async (req, res) => {
  const file = resolveFile(req.url ?? "/");
  if (!file || !existsSync(file)) {
    return notFound(res);
  }

  const fileStat = await stat(file);
  if (!fileStat.isFile()) {
    return notFound(res);
  }

  const type = types.get(path.extname(file)) ?? "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": fileStat.size,
    "Cache-Control": "no-store"
  });
  createReadStream(file).pipe(res);
});

server.listen(port, host, () => {
  console.log(`NorthStar website preview: http://${host}:${port}${base}/`);
});
