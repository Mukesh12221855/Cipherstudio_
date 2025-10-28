import React, { useEffect, useState } from "react";
import "../index.css";

interface IntroProps {
  onFinish: () => void;
}

const Intro: React.FC<IntroProps> = ({ onFinish }) => {
  const [visible, setVisible] = useState(true);

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      setVisible(false);
      onFinish();
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onFinish]);

  if (!visible) return null;

  return (
    <div className="intro-screen fade-in">
      <h1 className="intro-title">CipherStudio</h1>
      <p className="intro-prompt">Press Enter to continue</p>
    </div>
  );
};

export default Intro;
