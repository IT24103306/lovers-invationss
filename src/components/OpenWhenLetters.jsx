import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaLock, FaTimes } from "react-icons/fa";
import loveData from "../data/loveData";

function OpenWhenLetters() {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [lockedMessage, setLockedMessage] = useState("");

  const openLetter = (letter) => {
    if (letter.locked && new Date() < new Date(letter.unlockDate)) {
      const unlockDate = new Date(letter.unlockDate).toLocaleDateString(
        "en-GB",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      );

      setLockedMessage(`This letter will unlock on ${unlockDate} 💌`);
      return;
    }

    setLockedMessage("");
    setSelectedLetter(letter);
  };

  const closeLetter = () => {
    setSelectedLetter(null);
  };

  return (
    <section className="letters-section">
      <motion.div
        className="letters-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>WORDS FOR EVERY MOMENT</p>
        <h2>Open When Letters</h2>
        <span>
          Whenever you need me, one of these little letters will be waiting.
        </span>
      </motion.div>

      {lockedMessage && (
        <motion.p
          className="locked-letter-message"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {lockedMessage}
        </motion.p>
      )}

      <div className="letters-grid">
        {loveData.letters.map((letter, index) => (
          <motion.button
            type="button"
            className="letter-card"
            key={letter.id}
            onClick={() => openLetter(letter)}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -8 }}
          >
            <span className="letter-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="envelope">
              <div className="envelope-back"></div>
              <div className="envelope-paper">
                {letter.locked ? <FaLock /> : letter.icon}
              </div>
              <div className="envelope-front"></div>
              <div className="envelope-flap"></div>
              <FaEnvelope className="envelope-heart" />
            </div>

            <h3>{letter.title}</h3>
            <p>{letter.subtitle}</p>

            <small>
              {letter.locked ? "Locked for now" : "Tap to open"}
            </small>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedLetter && (
          <motion.div
            className="letter-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLetter}
          >
            <motion.article
              className="letter-modal"
              initial={{ opacity: 0, scale: 0.75, rotateX: -20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.75 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="letter-close"
                onClick={closeLetter}
                aria-label="Close letter"
              >
                <FaTimes />
              </button>

              <span className="letter-modal-icon">
                {selectedLetter.icon}
              </span>

              <small>A LETTER JUST FOR YOU</small>
              <h3>{selectedLetter.title}</h3>
              <p>{selectedLetter.message}</p>

              <div className="letter-ending">
                With all my love,
                <strong>{loveData.yourName} ❤️</strong>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default OpenWhenLetters;