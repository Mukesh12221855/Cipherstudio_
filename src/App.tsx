import React, { useState } from "react";
import Intro from "./components/Intro";
import AppContent from "./AppContent";

const App: React.FC = () => {
  const [showApp, setShowApp] = useState(false);

  return (
    <>
      {!showApp && <Intro onFinish={() => setShowApp(true)} />}
      {showApp && <AppContent />}
    </>
  );
};

export default App;
