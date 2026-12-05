import "../styles/ScreenshotFrame.css";
import BrowserBar from "./BrowserBar";

function ScreenshotFrame({ src, alt, className = "" }) {
  return (
    <div className={`screenshot-frame ${className}`.trim()}>
      <BrowserBar />
      <img src={src} alt={alt} />
    </div>
  );
}

export default ScreenshotFrame;
