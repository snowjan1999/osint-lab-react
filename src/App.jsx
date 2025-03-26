import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Your first image investigation</h1>
      <p>Course notes for tracing where a photo came from, using public tools and clear ethics.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Work on your own material or material provided for the course.</small></p>
    </main>
  );
}
