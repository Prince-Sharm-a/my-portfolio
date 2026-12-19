export default function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-mark" aria-hidden="true">
        <span>PS<span className="loading-period">.</span></span>
        <i />
      </div>
      <p>Preparing your experience</p>
    </div>
  );
}
