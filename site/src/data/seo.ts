import { app } from "./app";

export type SeoProps = {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  type?: "website" | "article";
};

export function absoluteUrl(path = "/") {
  const base = app.siteUrl.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (cleanPath === "/") {
    return app.siteUrl;
  }
  return `${base}${cleanPath}`;
}

export function pageTitle(title?: string) {
  return title ? `${title} | ${app.name}` : `${app.name}: Private Habit Tracker for Android`;
}

export function withoutBase(pathname: string) {
  const base = import.meta.env.BASE_URL;
  if (base !== "/" && pathname.startsWith(base)) {
    return `/${pathname.slice(base.length)}`.replace(/\/+/g, "/");
  }
  return pathname || "/";
}

export function withBase(path = "/") {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL;
  const cleanBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}` || "/";
}

export const defaultImage = "/assets/screenshots/5.webp";
