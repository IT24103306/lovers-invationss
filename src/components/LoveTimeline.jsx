import { motion } from "framer-motion";
import loveData from "../data/lovedata";

function LoveTimeline() {
  return (
    <section className="timeline-section">
      <motion.div
        className="timeline-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>EVERY LOVE HAS A STORY</p>
        <h2>Our Beautiful Journey</h2>
        <span>
          Every chapter with you has become my favourite memory.
        </span>
      </motion.div>

      <div className="timeline">
        {loveData.timeline.map((memory, index) => (
          <motion.article
            className={`timeline-item ${
              index % 2 === 0 ? "timeline-left" : "timeline-right"
            }`}
            key={memory.id}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -50 : 50,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="timeline-dot">{memory.icon}</div>

            <div className="timeline-card">
              <small>{memory.date}</small>
              <h3>{memory.title}</h3>
              <p>{memory.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default LoveTimeline;