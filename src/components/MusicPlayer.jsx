import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaMusic, FaPause, FaPlay } from "react-icons/fa";

function MusicPlayer({ shouldPlay }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!shouldPlay || !audioRef.current) return;

    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [shouldPlay]);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Music could not be played:", error);
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto">
        <source src="/music/love-song.mp3" type="audio/mpeg" />
      </audio>

      {shouldPlay && (
        <motion.div
          className="music-player"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            className={`music-disc ${isPlaying ? "disc-playing" : ""}`}
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={
              isPlaying
                ? {
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }
                : { duration: 0.3 }
            }
          >
            <FaMusic />
          </motion.div>

          <div className="music-details">
            <small>NOW PLAYING</small>
            <span>Our Special Song</span>
          </div>

          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>
        </motion.div>
      )}
    </>
  );
}

export default MusicPlayer;