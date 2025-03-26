import { useEffect, useRef } from "react";

const WIDGETS = {
  face: { src: "https://www.faceseek.online/widget.js", url: "https://www.faceseek.online/face-search", text: "free reverse face search" },
  ai: { src: "https://www.faceseek.online/ai-widget.js", url: "https://www.faceseek.online/ai-image-detector", text: "free AI & deepfake detector" },
};

const captionStyle = { font: "12px/1.4 sans-serif", textAlign: "center", margin: "6px 0" };

export default function FaceSeekWidget({ kind = "face", refCode = "YOURCODE" }) {
  const box = useRef(null);
  const w = WIDGETS[kind];

  useEffect(() => {
    const el = box.current;
    if (!el || !w) return undefined;
    const script = document.createElement("script");
    script.src = w.src;
    script.async = true;
    script.dataset.ref = refCode;
    el.appendChild(script);
    return () => {
      el.innerHTML = "";
    };
  }, [kind, refCode]);

  if (!w) return null;
  return (
    <div>
      <div ref={box} />
      <p style={captionStyle}>
        Powered by <a href={w.url} target="_blank" rel="noopener">FaceSeek</a> &mdash; {w.text}
      </p>
    </div>
  );
}
