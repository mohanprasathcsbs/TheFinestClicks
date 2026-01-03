
import Gallery from "./components/Gallery";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>The Finest Clicks</h1>

      {/* Floating YouTube Badge */}
      <a
        href="https://youtube.com/@tejasjet-mohan?si=B3MFB5ytmHGvavPL"
        target="_blank"
        rel="noopener noreferrer"
        className="yt-badge"
        aria-label="Visit my YouTube channel"
      >
        <span className="yt-icon">▶</span>
        <span className="yt-text">Mohan Prasath</span>
        <span className="tooltip">Visit my channel</span>
      </a>

      <Gallery />
    </div>
  );
}

export default App;
