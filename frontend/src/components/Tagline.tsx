import "./Tagline.css";

// "Real food... real fast" with the animated dots, shared by the home and menu pages
function Tagline() {
  return (
    <p className="tagline">
      Real food{" "}
      <span className="tagline-dots" aria-hidden="true">
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>{" "}
      real fast
    </p>
  );
}

export default Tagline;
