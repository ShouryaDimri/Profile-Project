import { NextResponse } from "next/server";

type TwitterPost = {
  id: string;
  url: string;
  title: string;
  excerpt: string;
  activityId: string;
  dateLabel: string;
};

const TWITTER_USERNAME = "dimri52016";

const timeAgo = (dateStr: string): string => {
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "Recent";

    const diffMs = Date.now() - date.getTime();
    if (diffMs < 0) return "Recent"; 
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return diffDays.toString() + " days ago";
    if (diffDays < 30) return Math.floor(diffDays / 7).toString() + "w ago";
    if (diffDays < 365) return Math.floor(diffDays / 30).toString() + "mo ago";
    return Math.floor(diffDays / 365).toString() + "y ago";
  } catch {
    return "Recent";
  }
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("profile") || TWITTER_USERNAME;

  try {
    const nitterServers = [
      "https://nitter.pussintheboots.net/" + username + "/rss",
    ];

    let xmlText = "";
    for (const server of nitterServers) {
      try {
        const response = await fetch(server, { next: { revalidate: 3600 } });
        if (response.ok) {
          xmlText = await response.text();
          break;
        }
      } catch (e) {
      }
    }

    if (!xmlText) {
      return NextResponse.json(
        { posts: [], source: "twitter", profile: username, error: "Could not fetch active Twitter RSS" },
        { status: 200 }
      );
    }

    const items = xmlText.split("<item>").slice(1, 6);
    const posts: TwitterPost[] = items.map((item, index) => {
      const getTag = (tag: string) => {
        const match = item.match(new RegExp("<" + tag + ">(.*?)</" + tag + ">", "is"));
        return match ? match[1].replace(/<!\[CDATA\[(.*?)\]\]>/g, "$1").trim() : "";
      };
      
      const pubDate = getTag("pubDate");
      const linkStr = getTag("link");
      const descHTML = getTag("description");
      
      const cleanDesc = descHTML.replace(/<[^>]*>?/gm, "").replace(/&apos;/g, "'").replace(/&quot;/g, "\"");
      const pseudoActivityId = new Date(pubDate).getTime().toString();
      
      const finalLink = linkStr.replace(/https:\/\/[^\/]+/, "https://twitter.com");

      return {
        id: "twitter-" + (index + 1),
        url: finalLink,
        title: "Recent Tweet (X)",
        excerpt: cleanDesc ? cleanDesc : "View this update on X",
        activityId: pseudoActivityId || Date.now().toString(), 
        dateLabel: timeAgo(pubDate) || "Recent",
      };
    });

    return NextResponse.json({ posts, source: "twitter", profile: username }, { status: 200 });

  } catch (err) {
    console.error("[Activity Route] Twitter feed error:", err);
    return NextResponse.json(
      { posts: [], source: "fallback", profile: username, error: "Failed to parse" },
      { status: 500 }
    );
  }
}
