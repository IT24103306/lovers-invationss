import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaLock, FaArrowRight } from "react-icons/fa";
import "./App.css";
import RelationshipCounter from "./components/RelationshipCounter";
import loveData from "./data/loveData";
import LoveTimeline from "./components/LoveTimeline";
import MusicPlayer from "./components/MusicPlayer";
import MemoryStars from "./components/MemoryStars";
import LoveReasons from "./components/LoveReasons";
import OpenWhenLetters from "./components/OpenWhenLetters";
import MemoryGallery from "./components/MemoryGallery";
import VoiceMessage from "./components/VoiceMessage";
import DigitalLoveLetter from "./components/DigitalLoveLetter";
import FuturePromises from "./components/FuturePromises";
import FinalSurprise from "./components/FinalSurprise";
import Footer from "./components/footer";

function App() {
  const [stage, setStage] = useState("opening");
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");

  const correctAnswer = loveData.secretAnswer;

  const checkAnswer = (event) => {
  event.preventDefault();

  if (
    answer.trim().toLowerCase() ===
    loveData.secretAnswer.trim().toLowerCase()
  ) {
    setMessage("");
    setStage("welcome");
  } else {
    setMessage(`Not quite, my love! Hint: ${loveData.secretHint}`);
  }
};

  return (
    <main className="app">
      <MusicPlayer shouldPlay={stage !== "opening"} />
      <div className="aurora aurora-one"></div>
      <div className="aurora aurora-two"></div>
      <div className="stars"></div>

      <AnimatePresence mode="wait">
        {stage === "opening" && (
          <motion.section
            key="opening"
            className="opening-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="heart-circle"
              animate={{
                scale: [1, 1.12, 1],
                rotate: [0, 3, -3, 0],
              }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <FaHeart />
            </motion.div>

            <p className="small-text">A special surprise is waiting for you</p>

            <h1>Hey, My Love</h1>

            <p className="description">
              Someone has created a beautiful little universe just for you.
            </p>

            <motion.button
              className="open-button"
              onClick={() => setStage("question")}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaHeart />
              Open My Surprise
            </motion.button>

            <p className="headphone-text">
              🎧 Use headphones for the best experience
            </p>
          </motion.section>
        )}

        {stage === "question" && (
          <motion.section
            key="question"
            className="question-screen"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="lock-circle"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <FaLock />
            </motion.div>

            <p className="section-label">ONE LITTLE QUESTION</p>

            <h2>Unlock Our Universe</h2>

            <p className="question-text">
              {loveData.secretQuestion}
            </p>

            <form onSubmit={checkAnswer} className="question-form">
              <input
                type="text"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="Type your answer..."
                autoFocus
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Unlock
                <FaArrowRight />
              </motion.button>
            </form>

            {message && (
              <motion.p
                className="error-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {message}
              </motion.p>
            )}
          </motion.section>
        )}

          {stage === "welcome" && (
  <motion.section
    key="welcome"
    className="welcome-screen"
    initial={{ opacity: 0, scale: 0.85 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
  >
    <p>Welcome to</p>

    <h1>Our Secret Love Universe</h1>

    <FaHeart className="welcome-heart" />

    <p className="love-message">
      Every moment with you is a beautiful memory.
    </p>

    <RelationshipCounter />
    <LoveTimeline />
    <MemoryStars />
    <LoveReasons />
            <OpenWhenLetters />
            <MemoryGallery />
            <VoiceMessage />
<DigitalLoveLetter />
<FuturePromises />
<FinalSurprise />
  </motion.section>
)}
      </AnimatePresence>
      <Footer />
    </main>
  );
}

export default App;