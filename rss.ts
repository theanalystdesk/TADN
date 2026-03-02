import { XMLParser } from "fast-xml-parser";

export type Episode = {
  title: string;
  pubDate: string;
  link?: string;
  guid?: string;
  description?: string;
  enclosureUrl?: string;
};

export async function fetchPodcastEpisodes(rssUrl: string, limit = 24): Promise<Episode[]> {
  const res = await fetch(rssUrl, { next: { revalidate: 600 } });
  if (!res.ok) throw new Error("Failed to fetch podcast RSS");

  const xml = await res.text();
  const parser = new XMLParser({ ignoreAttributes: false });
  const data = parser.parse(xml);

  const items = data?.rss?.channel?.item ?? [];
  const arr = Array.isArray(items) ? items : [items];

  return arr.slice(0, limit).map((it: any) => ({
    title: it.title ?? "",
    pubDate: it.pubDate ?? "",
    link: it.link,
    guid: typeof it.guid === "string" ? it.guid : it.guid?.["#text"],
    description: it.description ?? it["content:encoded"] ?? "",
    enclosureUrl: it.enclosure?.["@_url"],
  }));
}

export type YouTubeVideo = {
  id: string;
  title: string;
  published: string;
  link: string;
  thumbnail?: string;
};

export async function fetchYouTubeVideos(channelId: string, limit = 12): Promise<YouTubeVideo[]> {
  // YouTube provides an RSS feed for channel uploads
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  const res = await fetch(url, { next: { revalidate: 600 } });
  if (!res.ok) throw new Error("Failed to fetch YouTube RSS");

  const xml = await res.text();
  const parser = new XMLParser({ ignoreAttributes: false });
  const data = parser.parse(xml);

  const entries = data?.feed?.entry ?? [];
  const arr = Array.isArray(entries) ? entries : [entries];

  return arr.slice(0, limit).map((e: any) => ({
    id: e["yt:videoId"] ?? e.id ?? "",
    title: e.title ?? "",
    published: e.published ?? "",
    link: e.link?.["@_href"] ?? "",
    thumbnail: e["media:group"]?.["media:thumbnail"]?.["@_url"],
  }));
}
