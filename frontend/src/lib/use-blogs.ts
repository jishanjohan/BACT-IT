import { useEffect, useState } from "react";
import { blogPosts as staticPosts } from "./media-data";

const API = "https://bact-it.vercel.app/api";

type ApiBlog = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  created_at: string;
};

const fallbackImage =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80";

export function useBlogs() {
  const [posts, setPosts] = useState<any[]>(staticPosts);

  useEffect(() => {
    fetch(`${API}/media/blogs`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data: ApiBlog[]) => {
        const fromAdmin = data.map((b) => ({
          slug: b.slug,
          title: b.title,
          excerpt: b.excerpt,
          image: b.image || fallbackImage,
          category: b.category || "Blog",
          date: b.created_at,
          content: (b.content || "").split(/\n\s*\n/).filter(Boolean),
        }));
        setPosts([...fromAdmin, ...staticPosts]);
      })
      .catch(() => {});
  }, []);

  return posts;
}