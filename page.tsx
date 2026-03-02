import Link from "next/link";
import { fetchPodcastEpisodes, fetchYouTubeVideos } from "@/lib/rss";
import { getAllArticles } from "@/lib/articles";

const PODCAST_RSS = process.env.SPOTIFY_RSS_URL ?? "https://feeds.buzzsprout.com/2438322.rss";
const YT_CHANNEL = process.env.YOUTUBE_CHANNEL_ID ?? "UCb4ceyZL-kzGAMC3EXVlzsA";

export default async function HomePage() {
  const [episodes, videos] = await Promise.all([
    fetchPodcastEpisodes(PODCAST_RSS, 6),
    fetchYouTubeVideos(YT_CHANNEL, 6),
  ]);
  const articles = getAllArticles().slice(0, 6);

  const featuredEpisode = episodes[0];
  const featuredArticle = articles[0];

  return (
    <main>
      <div className="container hero">
        <div className="heroGrid">
          <section className="card">
            <div className="cardPad">
              <div className="kicker">FEATURED • LATEST EPISODE</div>
              <div className="h1">{featuredEpisode?.title ?? "Latest Episode"}</div>
              <div className="lede">
                {featuredEpisode?.pubDate ? new Date(featuredEpisode.pubDate).toLocaleString() : "New drop from TADN."}
              </div>

              <div className="btnRow">
                <a className="btn btnPrimary" href={featuredEpisode?.link ?? "/episodes"} target="_blank" rel="noreferrer">
                  Listen on Spotify <span className="badge">LIVE</span>
                </a>
                <Link className="btn" href="/episodes">More Episodes →</Link>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="cardPad">
              <div className="kicker">FEATURED • TOP STORY</div>
              <div className="h1" style={{ fontSize: 30 }}>{featuredArticle?.title ?? "Latest Article"}</div>
              <div className="lede">{featuredArticle?.excerpt ?? "Fresh takes, previews, recaps, and more."}</div>

              <div className="btnRow">
                <Link className="btn btnPrimary" href={featuredArticle ? `/articles/${featuredArticle.slug}` : "/articles"}>
                  Read Story <span className="badge">NEW</span>
                </Link>
                <Link className="btn" href="/articles">More Articles →</Link>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <h2>Latest Episodes</h2>
            <Link href="/episodes">View all</Link>
          </div>
          <div className="grid3">
            {episodes.map((ep) => (
              <a className="item" key={ep.guid || ep.title} href={ep.link ?? "/episodes"} target="_blank" rel="noreferrer">
                <div className="meta">
                  <span className="pill">EPISODE</span>
                  <span>{ep.pubDate ? new Date(ep.pubDate).toLocaleDateString() : ""}</span>
                </div>
                <div className="title">{ep.title}</div>
                <div className="excerpt">Tap to listen on Spotify.</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <h2>Latest Articles</h2>
            <Link href="/articles">View all</Link>
          </div>
          <div className="grid3">
            {articles.map((a) => (
              <Link className="item" key={a.slug} href={`/articles/${a.slug}`}>
                <div className="meta">
                  <span className="pill">{a.category.toUpperCase()}</span>
                  <span>{a.date ? new Date(a.date).toLocaleDateString() : ""}</span>
                </div>
                <div className="title">{a.title}</div>
                <div className="excerpt">{a.excerpt}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <h2>Watch (YouTube)</h2>
            <Link href="/watch">View all</Link>
          </div>
          <div className="grid3">
            {videos.map((v) => (
              <a className="item" key={v.id} href={v.link} target="_blank" rel="noreferrer">
                <div className="meta">
                  <span className="pill">VIDEO</span>
                  <span>{v.published ? new Date(v.published).toLocaleDateString() : ""}</span>
                </div>
                <div className="title">{v.title}</div>
                <div className="excerpt">Tap to watch on YouTube.</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
