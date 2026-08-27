import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import loveData from "../data/loveData";

function RelationshipCounter() {
  const calculateTime = () => {
    const startDate = new Date(loveData.relationshipStartDate);
    const currentDate = new Date();

    let difference = currentDate - startDate;

    if (difference < 0) {
      difference = 0;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const years = Math.floor(days / 365);
    const remainingDaysAfterYears = days % 365;
    const months = Math.floor(remainingDaysAfterYears / 30);
    const remainingDays = remainingDaysAfterYears % 30;
    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    return {
      years,
      months,
      days: remainingDays,
      hours,
      minutes,
      seconds,
    };
  };

  const [time, setTime] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeItems = [
    { label: "Years", value: time.years },
    { label: "Months", value: time.months },
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <motion.div
      className="counter-section"
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <p className="counter-title">We have been together for</p>

      <div className="counter-grid">
        {timeItems.map((item) => (
          <div className="counter-card" key={item.label}>
            <span>{String(item.value).padStart(2, "0")}</span>
            <small>{item.label}</small>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default RelationshipCounter;