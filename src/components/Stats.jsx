import { useEffect, useRef, useState } from "react";
import "../styles/Stats.css";
import { useInView } from "react-intersection-observer";

function useCountUp(end, { duration = 2000, decimals = 0, active = false } = {}) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active || startedRef.current) return undefined;
    startedRef.current = true;

    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(end * eased);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [active, end, duration]);

  return decimals > 0 ? value.toFixed(decimals) : Math.round(value);
}

function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const successRate = useCountUp(95, { active: inView, duration: 2000 });
  const revenueRecovery = useCountUp(2.8, { active: inView, duration: 2000, decimals: 1 });
  const patientsManaged = useCountUp(12, { active: inView, duration: 2000 });

  return (
    <section
       ref={ref}
       className="stats"
       data-aos="fade-up"
    >

      <div className="stat-card">
        <h2>{successRate}%</h2>
        <p>Follow-up Success Rate</p>
      </div>

      <div className="stat-card">
        <h2>₹{revenueRecovery}Cr+</h2>
        <p>Revenue Recovery</p>
      </div>

      <div className="stat-card">
        <h2>{patientsManaged}K+</h2>
        <p>Patients Managed</p>
      </div>

      <div className="stat-card">
        <h2>24×7</h2>
        <p>AI Monitoring</p>
      </div>

    </section>
  );
}

export default Stats;
