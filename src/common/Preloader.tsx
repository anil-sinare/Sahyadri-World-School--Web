import { useState, useEffect } from "react";

const Preloader = () => {
  const [fadeOut, setFadeOut] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => setVisible(false), 1000); // Remove after fade
      }, 400);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  if (!visible) return null;

  return (
    <div
      id="preloader"
      className={`preloader-wrapper ${fadeOut ? "fade-out" : ""}`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "linear-gradient(135deg, #eaf3ff 0%, #f9fbff 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        overflow: "hidden",
      }}
    >
      <div className="preloader-content text-center">
        <img
          src="/assets/img/logo/SHS_11zon.webp"
          alt="Sahyadri Logo"
          style={{
            width: "240px",
            animation: "pulse 1.4s infinite ease-in-out",
          }}
        />
        <p
          style={{
            marginTop: "15px",
            color: "#004080",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "1px",
          }}
        ></p>
      </div>

      <style>{`
        .preloader-wrapper {
          opacity: 1;
          transform: scale(1);
          transition: opacity 1s ease, transform 1s ease;
        }
        .preloader-wrapper.fade-out {
          opacity: 0;
          transform: scale(1.1);
          pointer-events: none;
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.9; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Preloader;
