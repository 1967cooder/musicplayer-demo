import { useContext } from "react";
import { MusicContext } from "../contexts/MusicContext";

const useMusicPlayer = () => {
  const [state, setState] = useContext(MusicContext);

  const togglePlay = () => {
    console.log(state);
    if (state.isPlaying) {
      state.audioPlayer.pause();
      setState({ ...state, isPlaying: false });
    } else {
      state.audioPlayer.play();
      setState({ ...state, isPlaying: true });
    }
  };

  const stop = () => {
    state.audioPlayer.pause();
    state.audioPlayer.currentTime = 0;
    setState({ ...state, isPlaying: false });
  };

  return {
    togglePlay,
    stop,
    isPlaying: state.isPlaying,
  };
};

export { useMusicPlayer };
