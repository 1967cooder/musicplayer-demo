import { useState } from "react";
import "./App.css";
import sinisterMusic from "./assets/sinister.mp3";
import PlayerControls from "./components/PlayerControls";
import { MusicContext } from "./contexts/MusicContext";

function App() {
  const [state, setState] = useState({
    audioPlayer: new Audio(sinisterMusic),
    isPlaying: false,
  });

  return (
    <>
      <MusicContext.Provider value={[state, setState]}>
        <div>App will be here</div>
        <PlayerControls />
      </MusicContext.Provider>
    </>
  );
}

export default App;
