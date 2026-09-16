import "../styles/Blog.css";
import { Link } from "react-router-dom";
import posts from "../data/posts";

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function Blog() {
  const sorted = [...posts].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <section className="blog-page" data-aos="fade-up">
      <div className="section-title">
        <span>BLOG</span>
        <h2>Insights On Patient Recovery &amp; Hospital Operations</h2>
        <p>
          Notes from building MedYFlow AI — recovery intelligence,
          follow-up automation, and what we're learning from hospitals.
        </p>
      </div>

      {sorted.length === 0 ? (
        <p className="blog-empty">No posts yet — check back soon.</p>
      ) : (
        <div className="blog-list">
          {sorted.map((post) => (
            <Link
              to={`/blog/${post.slug}`}
              className="blog-card"
              key={post.slug}
            >
              <span className="blog-date">{formatDate(post.date)}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="blog-read-more">Read More →</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default Blog;
