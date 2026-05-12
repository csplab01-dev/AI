"use server";

import { createShortUrl, getUrlInfo } from "@/lib/url-shortener";

export async function shortenUrlAction(url: string) {
  const shortKey = createShortUrl(url);
  return { shortKey };
}

export async function getUrlInfoAction(shortKey: string) {
  return getUrlInfo(shortKey);
}
