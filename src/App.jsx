import React, { useRef } from "react";

export default function VideoPlayerUseRef() {
  const videoRef = useRef(null);

  const handlePlay = () => {
    videoRef.current?.play();
  };

  const handlePause = () => {
    videoRef.current?.pause();
  };

  const handleForward = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = videoRef.current.currentTime + 5;
  };

  const handleRewind = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 5);
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>Custom Video Player (useRef)</h2>

      <video
        ref={videoRef}
        width="640"
        controls={false}
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        style={{ borderRadius: 8, border: "1px solid #ccc", display: "block" }}
      />

      <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={handlePlay}>▶️ Play</button>
        <button onClick={handlePause}>⏸ Pause</button>
        <button onClick={handleRewind}>⏪ Rewind (-5s)</button>
        <button onClick={handleForward}>⏩ Forward (+5s)</button>
      </div>

      <div style={{ marginTop: 16, background: "#f7f7f7", padding: 12, borderRadius: 8 }}>
        <h3>Very Important Observation (Write This)</h3>
        <ul>
          <li>Clicking Play / Pause / Forward / Rewind does <b>NOT</b> change React state</li>
          <li>It does <b>NOT</b> change the video source</li>
          <li>It still changes the video behavior (playing/pausing/seeking)</li>
        </ul>
        <p>
          This happens because the video is controlled using <b>useRef</b>. A ref gives direct access
          to the DOM element, and updating it does <b>not</b> cause a React re-render.
          This proves that not all UI behavior in React requires state.
        </p>
      </div>
    </div>
  );
}
