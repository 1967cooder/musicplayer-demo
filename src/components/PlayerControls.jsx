import { FaPause, FaPlay, FaStop } from "react-icons/fa6";
import { useMusicPlayer } from "../hooks/useMusicPlayer";

const PlayerControls = () => {
  const music = useMusicPlayer();

  return (
    <div>
      {music.isPlaying ? (
        <button onClick={music.togglePlay}>
          <FaPlay />
        </button>
      ) : (
        <button onClick={music.togglePlay}>
          <FaPause />
        </button>
      )}
      <button onClick={music.stop}>
        <FaStop />
      </button>
    </div>
  );
};

export default PlayerControls;
