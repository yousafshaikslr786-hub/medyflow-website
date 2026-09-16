import "../styles/Blog.css";
import { Link, useParams } from "react-router-dom";
import posts from "../data/posts";

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="blog-post-page" data-aos="fade-up">
        <div className="blog-post-notfound">
          <h1>Post Not Found</h1>
          <p>This blog post doesn't exist or may have been moved.</p>
          <Link to="/blog" className="primary-btn">Back To Blog</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="blog-post-page" data-aos="fade-up">
      <div className="blog-post-header">
        <Link to="/blog" className="blog-back-link">← Back To Blog</Link>
        <span className="blog-date">{formatDate(post.date)} · {post.author}</span>
        <h1>{post.title}</h1>
      </div>

      <div className="blog-post-body">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="blog-post-footer">
        <Link to="/#contact" className="primary-btn">Book Executive Assessment</Link>
      </div>
    </section>
  );
}

export default BlogPost;
