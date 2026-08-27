import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaPause, FaMicrophone } from "react-icons/fa";

function VoiceMessage() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleVoice = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.error("Voice message error:", error);
      }
    }
  };

  return (
    <section className="voice-section">
      <motion.div
        className="voice-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>LISTEN WITH YOUR HEART</p>
        <h2>A Message From Me</h2>
        <span>
          Some feelings are better heard than written.
        </span>
      </motion.div>

      <motion.div
        className="voice-player"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="voice-icon">
          <FaMicrophone />
        </div>

        <div className="voice-information">
          <small>PERSONAL VOICE MESSAGE</small>
          <h3>For My Favourite Person</h3>

          <div className={`voice-wave ${playing ? "wave-playing" : ""}`}>
            {Array.from({ length: 28 }).map((_, index) => (
              <span
                key={index}
                style={{ animationDelay: `${index * 0.06}s` }}
              ></span>
            ))}
          </div>
        </div>

        <button type="button" onClick={toggleVoice}>
          {playing ? <FaPause /> : <FaPlay />}
        </button>

        <audio
          ref={audioRef}
          src="/audio/voice-message.mp3"
          onEnded={() => setPlaying(false)}
        />
      </motion.div>
    </section>
  );
}

export default VoiceMessage;