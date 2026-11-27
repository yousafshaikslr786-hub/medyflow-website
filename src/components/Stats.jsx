import "../styles/Stats.css";
import { useInView } from "react-intersection-observer";

function Stats() {
  const { ref } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section
       ref={ref}
       className="stats"
       data-aos="fade-up"
    >

      <div className="stat-card">
        <h2>AI Risk Scoring</h2>
        <p>Predicts which patients are likely to miss follow-ups</p>
      </div>

      <div className="stat-card">
        <h2>Real-Time Revenue Tracking</h2>
        <p>Live dashboard of recovered and at-risk revenue</p>
      </div>

      <div className="stat-card">
        <h2>Bulk CSV/Excel Upload</h2>
        <p>Upload thousands of patient records in seconds</p>
      </div>

      <div className="stat-card">
        <h2>24×7 AI Monitoring</h2>
        <p>Continuous tracking of patient recovery status</p>
      </div>

    </section>
  );
}

export default Stats;
