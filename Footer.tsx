export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footerRow">
          <div>
            <div style={{ fontWeight: 950 }}>The Analyst Desk Network</div>
            <small>Independent sports coverage • Podcast + video</small>
          </div>
          <div>
            <small>© {new Date().getFullYear()} TADN.ca • All rights reserved</small>
          </div>
        </div>
      </div>
    </footer>
  );
}
