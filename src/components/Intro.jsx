import React, { useEffect, useState } from "react";
import "../index.css";

export default function Intro({ onFinish }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onFinish) onFinish();
    }, 3500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    visible && (
      <div className="intro-screen fade-in">
        <h1 className="intro-title">CipherStudio</h1>
      </div>
    )
  );
}
