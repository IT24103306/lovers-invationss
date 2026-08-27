import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import loveData from "../data/loveData";

function MemoryStars() {
  const [selectedMemory, setSelectedMemory] = useState(null);

  return (
    <section className="memory-stars-section">
      <motion.div
        className="memory-stars-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>TOUCH THE STARS</p>
        <h2>Our Memory Constellation</h2>

        <span>
          Every star in this universe holds a beautiful memory of us.
        </span>
      </motion.div>

      <div className="memory-sky">
        <div className="constellation-line line-one"></div>
        <div className="constellation-line line-two"></div>
        <div className="constellation-line line-three"></div>

        {loveData.memories.map((memory, index) => (
          <motion.button
            type="button"
            className={`memory-star memory-star-${index + 1}`}
            key={memory.id}
            onClick={() => setSelectedMemory(memory)}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.65, 1, 0.65],
            }}
            transition={{
              duration: 1.8 + index * 0.3,
              repeat: Infinity,
            }}
            whileHover={{ scale: 1.6 }}
            aria-label={`Open memory: ${memory.title}`}
          >
            <span>{memory.icon}</span>
          </motion.button>
        ))}

        <p className="memory-instruction">
          Click a glowing star to reveal a memory
        </p>
      </div>

      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="memory-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
          >
            <motion.article
              className="memory-modal"
              initial={{ opacity: 0, scale: 0.7, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="memory-close-button"
                onClick={() => setSelectedMemory(null)}
                aria-label="Close memory"
              >
                <FaTimes />
              </button>

              <div className="memory-modal-icon">
                {selectedMemory.icon}
              </div>

              <small>{selectedMemory.date}</small>
              <h3>{selectedMemory.title}</h3>
              <p>{selectedMemory.message}</p>

              <span className="memory-signature">
                A memory written in our stars ✨
              </span>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default MemoryStars;