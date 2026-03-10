import React, { useEffect, useState } from "react";

const DateTime = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const weekday = now.toLocaleDateString("en-US", { weekday: "short" });
  const month = now.toLocaleDateString("en-US", { month: "short" });
  const day = now.getDate();
  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <p
      className="date-time"
      aria-label={`Current date and time ${weekday} ${month} ${day} ${time}`}
    >
      <span className="date-segment">{`${weekday} ${month} ${day}`}</span>
      <span className="time-segment">{time}</span>
    </p>
  );
};

export default DateTime;
