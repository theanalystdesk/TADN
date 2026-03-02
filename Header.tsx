import Link from "next/link";

export default function Header() {
  return (
    <>
      <div className="ticker">
        <div className="container">
          THE ANALYST DESK NETWORK • EPISODES • ARTICLES • WHERE EVERYDAY FEELS LIKE GAME DAY
        </div>
      </div>
      <div className="navbar">
        <div className="container">
          <div className="navrow">
            <Link className="brand" href="/">
              <img src="/tad-logo.png" alt="TADN logo" />
              <div>
                <div className="title">The Analyst Desk Network</div>
                <div className="tag">Where everyday feels like game day</div>
              </div>
            </Link>

            <nav className="links">
              <Link href="/episodes">Episodes</Link>
              <Link href="/articles">Articles</Link>
              <Link href="/watch">Watch</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
