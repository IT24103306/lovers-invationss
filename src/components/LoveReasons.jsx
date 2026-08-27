import { useState } from "react";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import loveData from "../data/loveData";

function LoveReasons() {
  const [openedCards, setOpenedCards] = useState([]);

  const toggleCard = (id) => {
    setOpenedCards((currentCards) =>
      currentCards.includes(id)
        ? currentCards.filter((cardId) => cardId !== id)
        : [...currentCards, id]
    );
  };

  return (
    <section className="reasons-section">
      <motion.div
        className="reasons-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>JUST A FEW OF A MILLION</p>
        <h2>Reasons Why I Love You</h2>
        <span>
          Tap each heart to discover one of the many reasons you are special.
        </span>
      </motion.div>

      <div className="reasons-grid">
        {loveData.reasons.map((reason, index) => {
          const isOpened = openedCards.includes(reason.id);

          return (
            <motion.button
              type="button"
              className={`reason-card ${isOpened ? "reason-opened" : ""}`}
              key={reason.id}
              onClick={() => toggleCard(reason.id)}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -7 }}
            >
              {!isOpened ? (
                <div className="reason-front">
                  <span className="reason-number">{reason.number}</span>

                  <motion.div
                    className="reason-heart"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    <FaHeart />
                  </motion.div>

                  <p>Tap to reveal</p>
                </div>
              ) : (
                <motion.div
                  className="reason-content"
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                >
                  <span className="reason-icon">{reason.icon}</span>
                  <h3>{reason.title}</h3>
                  <p>{reason.message}</p>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

export default LoveReasons;