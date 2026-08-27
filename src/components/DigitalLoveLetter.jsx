import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaTimes } from "react-icons/fa";
import loveData from "../data/loveData";

function DigitalLoveLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="digital-letter-section">
      <div className="digital-letter-heading">
        <p>FROM MY HEART TO YOURS</p>
        <h2>One Special Letter</h2>
        <span>I wrote every word with love.</span>
      </div>

      <motion.button
        type="button"
        className="sealed-letter"
        onClick={() => setOpened(true)}
        whileHover={{ scale: 1.04, rotate: -1 }}
        whileTap={{ scale: 0.97 }}
      >
        <div className="sealed-letter-flap"></div>
        <FaHeart />
        <span>Tap to open my letter</span>
      </motion.button>

      <AnimatePresence>
        {opened && (
          <motion.div
            className="digital-letter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpened(false)}
          >
            <motion.article
              className="digital-letter-paper"
              initial={{ opacity: 0, y: 80, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: 80 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpened(false)}
                className="digital-letter-close"
              >
                <FaTimes />
              </button>

              <small>A LOVE LETTER</small>
              <h3>{loveData.loveLetter.title}</h3>

              <strong>{loveData.loveLetter.greeting}</strong>

              {loveData.loveLetter.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <div className="digital-letter-signature">
                <span>{loveData.loveLetter.ending}</span>
                <strong>{loveData.yourName} ❤️</strong>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default DigitalLoveLetter;