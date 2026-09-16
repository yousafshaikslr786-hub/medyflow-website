import "../styles/Demo.css";

function Demo() {
  return (
    <section className="demo">

      <span>LIVE DEMO</span>

      <h2>See MedYFlow AI In Action</h2>

      <p>
        We're finishing a recorded walkthrough. In the meantime, book a
        live session and we'll show you exactly how MedYFlow AI automates
        follow-ups, predicts patient risk and recovers hospital revenue.
      </p>

      <a href="/#contact" className="video-box">
        <div className="play-button">
          ▶
        </div>
        <p>Request a Live Walkthrough</p>
      </a>

    </section>
  );
}

export default Demo;
