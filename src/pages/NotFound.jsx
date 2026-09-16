import "../styles/NotFound.css";

function NotFound() {
  return (
    <section className="notfound">
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a href="/" className="primary-btn">Back To Home</a>
    </section>
  );
}

export default NotFound;
