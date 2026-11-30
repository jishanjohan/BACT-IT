import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BlogGrid } from "@/components/MediaCards";
import { useBlogs } from "@/lib/use-blogs";

export default function Blog() {
  const { slug } = useParams();
  const blogPosts = useBlogs();

  if (slug) {
    const post = blogPosts.find((p) => p.slug === slug);
    if (!post) {
      return (
        <section className="page-container" style={{ padding: "96px 0", textAlign: "center" }}>
          <h1>Loading…</h1>
          <Link to="/blog" className="text-action">Back to blog</Link>
        </section>
      );
    }
    const more = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
    return (
      <div data-testid="blog-post-page">
        <style>{postCss}</style>
        <section className="post-hero" style={{ backgroundImage: `url("${post.image}")` }}>
          <div className="post-hero-overlay" />
          <div className="page-container post-hero-inner">
            <Link to="/blog" className="post-back"><ArrowLeft size={16} aria-hidden="true" /> All posts</Link>
            <span className="post-tag">{post.category}</span>
            <h1>{post.title}</h1>
            <time>{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
          </div>
        </section>
        <article className="page-container post-body">
          {post.content.map((para: string, i: number) => <p key={i}>{para}</p>)}
          <div className="post-cta">
            <p>Need guidance on your career or business?</p>
            <Link to="/contact" className="post-cta-btn">Talk to our team</Link>
          </div>
        </article>
        {more.length > 0 && (
          <section className="page-container" style={{ paddingBottom: 80 }}>
            <h2 style={{ color: "#0b2345" }}>More articles</h2>
            <BlogGrid posts={more} />
          </section>
        )}
      </div>
    );
  }

  return (
    <div data-testid="blog-page">
      <style>{postCss}</style>
      <section className="post-hero post-hero-plain">
        <div className="page-container post-hero-inner">
          <span className="post-tag">BACT IT Blog</span>
          <h1>Career Guidance, Tech Insights &amp; Advice</h1>
          <p>Practical articles on IT careers, training, software and digital business.</p>
        </div>
      </section>
      <section className="page-container" style={{ paddingBottom: 80 }}>
        <BlogGrid posts={blogPosts} />
      </section>
    </div>
  );
}

const postCss = `
.post-hero { position: relative; background: center/cover no-repeat; color: #fff; padding: 96px 0 72px; }
.post-hero-plain { background: linear-gradient(135deg, #0b2345 0%, #0e3a6b 60%, #00658f 100%); text-align: center; }
.post-hero-overlay { position: absolute; inset: 0; background: linear-gradient(115deg, rgba(11,35,69,.92), rgba(11,35,69,.7)); }
.post-hero-inner { position: relative; z-index: 1; max-width: 820px; }
.post-hero-plain .post-hero-inner { margin: 0 auto; }
.post-hero h1 { font-size: clamp(1.9rem, 4vw, 3rem); margin: 14px 0; color: #fff; line-height: 1.15; }
.post-hero p { color: rgba(255,255,255,.85); font-size: 1.05rem; margin: 0; }
.post-hero time { color: rgba(255,255,255,.75); }
.post-tag { display: inline-block; font-size: .8rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #5fd4ff; }
.post-back { display: inline-flex; align-items: center; gap: 6px; color: #fff; text-decoration: none; margin-bottom: 24px; opacity: .85; }
.post-back:hover { opacity: 1; }
.post-body { max-width: 760px; padding: 56px 0; }
.post-body p { font-size: 1.1rem; line-height: 1.85; color: #33445a; margin: 0 0 22px; }
.post-cta { margin-top: 36px; padding: 28px; border-radius: 18px; background: #f2f8fc; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.post-cta p { margin: 0; font-weight: 600; color: #0b2345; }
.post-cta-btn { background: #00a3e0; color: #fff; padding: 12px 24px; border-radius: 999px; text-decoration: none; font-weight: 600; }
`;