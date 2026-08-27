import { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { FaHeart, FaWhatsapp } from "react-icons/fa";
import loveData from "../data/loveData";


function FinalSurprise() {
  const [accepted, setAccepted] = useState(false);

  const whatsappUrl =
    `https://wa.me/${loveData.finalSurprise.whatsappNumber}` +
    `?text=${encodeURIComponent(
      loveData.finalSurprise.whatsappMessage
    )}`;

  return (
    <section className="final-surprise-section">
     {accepted && (
  <Confetti
    width={window.innerWidth}
    height={window.innerHeight}
    numberOfPieces={500}
    recycle={false}
    gravity={0.18}
    initialVelocityY={18}
    colors={[
      "#ff4f87",
      "#ffd384",
      "#9b72df",
      "#ffffff",
      "#4ea8ff",
    ]}
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: 9999,
      pointerEvents: "none",
    }}
  />
)}

      {!accepted ? (
        <motion.div
          className="final-question"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <FaHeart className="final-heart" />
          <p>ONE LAST QUESTION</p>
          <h2>{loveData.finalSurprise.title}</h2>
          <span>{loveData.finalSurprise.message}</span>

          <motion.button
            type="button"
            onClick={() => setAccepted(true)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            Yes, Always ❤️
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          className="accepted-message"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            className="accepted-heart"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 1.3 }}
          >
            <FaHeart />
          </motion.div>

          <h2>{loveData.finalSurprise.acceptedTitle}</h2>
          <p>{loveData.finalSurprise.acceptedMessage}</p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp />
            Send My Answer
          </a>
        </motion.div>
      )}
    </section>
  );
}

export default FinalSurprise;