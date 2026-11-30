import { Link } from "react-router-dom";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import type { BlogPost, Video } from "@/lib/media-data";

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="media-grid">
      <style>{mediaCss}</style>
      {posts.map((post) => (
        <Link to={`/blog/${post.slug}`} className="media-card" key={post.slug}>
          <div className="media-thumb">
            <img src={post.image} alt={post.title} loading="lazy" />
            <span className="media-tag">{post.category}</span>
          </div>
          <div className="media-body">
            <time>{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</time>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <span className="media-more">Read more <ArrowUpRight size={15} aria-hidden="true" /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function VideoGrid({ items }: { items: Video[] }) {
  if (items.length === 0) {
    return (
      <div className="media-grid">
        <style>{mediaCss}</style>
        {[1, 2, 3].map((n) => (
          <div className="media-card media-empty" key={n}>
            <div className="media-thumb media-thumb-empty">
              <PlayCircle size={48} aria-hidden="true" />
            </div>
            <div className="media-body">
              <h3>Video coming soon</h3>
              <p>Career guidance and training videos will appear here.</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="media-grid">
      <style>{mediaCss}</style>
      {items.map((v) => (
        <div className="media-card" key={v.youtubeId}>
          <div className="media-video">
            <iframe
              src={`https://www.youtube.com/embed/${v.youtubeId}`}
              title={v.title}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="media-body">
            <h3>{v.title}</h3>
            <p>{v.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const mediaCss = `
.media-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 36px; }
.media-card { display: flex; flex-direction: column; background: #fff; border: 1px solid #e6edf5; border-radius: 18px; overflow: hidden; text-decoration: none; color: inherit; transition: transform .3s ease, box-shadow .3s ease; }
.media-card:hover { transform: translateY(-8px); box-shadow: 0 18px 40px rgba(11,35,69,.12); }
.media-thumb { position: relative; aspect-ratio: 16/9; overflow: hidden; }
.media-thumb img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.media-card:hover .media-thumb img { transform: scale(1.06); }
.media-thumb-empty { display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #0b2345, #00658f); color: rgba(255,255,255,.8); }
.media-tag { position: absolute; top: 14px; left: 14px; background: rgba(11,35,69,.85); color: #fff; font-size: .75rem; font-weight: 600; padding: 5px 12px; border-radius: 999px; }
.media-video { aspect-ratio: 16/9; }
.media-video iframe { width: 100%; height: 100%; border: 0; }
.media-body { padding: 22px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.media-body time { font-size: .8rem; color: #00a3e0; font-weight: 600; }
.media-body h3 { margin: 0; font-size: 1.1rem; color: #0b2345; line-height: 1.35; }
.media-body p { margin: 0; color: #5b6b80; line-height: 1.6; font-size: .95rem; }
.media-more { margin-top: auto; padding-top: 8px; display: inline-flex; align-items: center; gap: 6px; color: #00a3e0; font-weight: 600; font-size: .9rem; }
@media (max-width: 900px) { .media-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px) { .media-grid { grid-template-columns: 1fr; } }
`;