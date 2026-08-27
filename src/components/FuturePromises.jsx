import { motion } from "framer-motion";
import loveData from "../data/loveData";

function FuturePromises() {
  return (
    <section className="promises-section">
      <div className="promises-heading">
        <p>THE STORY AHEAD</p>
        <h2>My Promises To You</h2>
        <span>Our best chapters are still waiting to be written.</span>
      </div>

      <div className="promises-grid">
        {loveData.promises.map((promise, index) => (
          <motion.article
            className="promise-card"
            key={promise.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <span>{promise.icon}</span>
            <h3>{promise.title}</h3>
            <p>{promise.message}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default FuturePromises;