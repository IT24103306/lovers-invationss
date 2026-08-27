import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import loveData from "../data/loveData.js";

function MemoryGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeGallery = () => {
    setSelectedIndex(null);
  };

  const showPrevious = (event) => {
    event.stopPropagation();

    setSelectedIndex((currentIndex) =>
      currentIndex === 0
        ? loveData.gallery.length - 1
        : currentIndex - 1
    );
  };

  const showNext = (event) => {
    event.stopPropagation();

    setSelectedIndex((currentIndex) =>
      currentIndex === loveData.gallery.length - 1
        ? 0
        : currentIndex + 1
    );
  };

  const selectedPhoto =
    selectedIndex !== null
      ? loveData.gallery[selectedIndex]
      : null;

  return (
    <section className="gallery-section">
      <motion.div
        className="gallery-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>CAPTURED WITH LOVE</p>
        <h2>Our Favourite Memories</h2>

        <span>
          A collection of little moments that mean everything to us.
        </span>
      </motion.div>

      <div className="gallery-grid">
        {loveData.gallery.map((photo, index) => (
          <motion.button
            type="button"
            className={`gallery-card gallery-card-${index + 1}`}
            key={photo.id}
            onClick={() => setSelectedIndex(index)}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ scale: 1.02 }}
          >
            <img src={photo.image} alt={photo.title} />

            <div className="gallery-overlay">
              <small>{photo.date}</small>
              <h3>{photo.title}</h3>
              <span>View memory</span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="gallery-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeGallery}
          >
            <button
              type="button"
              className="gallery-close"
              onClick={closeGallery}
              aria-label="Close gallery"
            >
              <FaTimes />
            </button>

            <button
              type="button"
              className="gallery-arrow gallery-previous"
              onClick={showPrevious}
              aria-label="Previous photo"
            >
              <FaChevronLeft />
            </button>

            <motion.figure
              className="gallery-modal-content"
              key={selectedPhoto.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
              />

              <figcaption>
                <small>{selectedPhoto.date}</small>
                <h3>{selectedPhoto.title}</h3>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              className="gallery-arrow gallery-next"
              onClick={showNext}
              aria-label="Next photo"
            >
              <FaChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default MemoryGallery;