import express, { type Express, type Request, type Response, type NextFunction } from "express";
import fs from "fs";
import path from "path";
import compression from "compression";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // Clients pay for data: pages go out compressed, and a file whose address carries its own version (?v=) is
  // downloaded once and never again.
  app.use(compression());
  app.use(express.static(distPath, {
    setHeaders: (res) => { if (/[?&]v=[0-9a-z]{6,}/.test((res as Response).req.originalUrl)) res.setHeader("Cache-Control", "public, max-age=31536000, immutable"); },
  }));

  // fall through to index.html if the file doesn't exist
  app.use("/{*path}", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}

// kamlife.co.za is the manual-coaching brand. Its root serves the /start page itself
// (no redirect, so the address bar and share links stay kamlife.co.za), not the Coach K app.
export function isKamlifeDomain(host: string | undefined): boolean {
  const h = (host ?? "").toLowerCase().split(":")[0];
  return h === "kamlife.co.za" || h === "www.kamlife.co.za";
}

export function kamlifeDomainRoot(req: Request, res: Response, next: NextFunction) {
  // Instagram's bio editor turns "/start/#ig" into "/start/%23ig", a path that fell through to the
  // Coach K app instead of the start page. Send it back to the start page with its source tag.
  const low = req.path.toLowerCase();
  const pre = ["/start/%23", "/start%23"].find((x) => low.startsWith(x));
  if (pre && (req.method === "GET" || req.method === "HEAD")) {
    const tag = req.path.slice(pre.length).split("/").join("");
    const ok = tag.length > 0 && tag.length <= 20 && [...tag.toLowerCase()].every((c) => "abcdefghijklmnopqrstuvwxyz0123456789-_".includes(c));
    return res.redirect(302, ok ? `/start/#${tag}` : "/start/");
  }
  if ((req.method === "GET" || req.method === "HEAD") && req.path === "/" && isKamlifeDomain(req.headers.host)) {
    req.url = "/start/index.html";
  }
  next();
}
