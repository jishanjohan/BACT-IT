import { useState } from "react";
import { useAuth } from "@clerk/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const API = "https://bact-it.vercel.app/api";

type Blog = { slug: string; title: string; excerpt: string; content: string; image: string; category: string; published: boolean };
type Video = { video_id: string; title: string; youtube_url: string; description: string; published: boolean };

const emptyBlog = { title: "", excerpt: "", content: "", image: "", category: "", published: true };
const emptyVideo = { title: "", youtube_url: "", description: "", published: true };

const input: React.CSSProperties = { width: "100%", padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, boxSizing: "border-box", fontFamily: "inherit" };
const box: React.CSSProperties = { marginTop: 50, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 24 };
const btn: React.CSSProperties = { background: "#2563eb", color: "#fff", border: "none", padding: "11px 22px", borderRadius: 8, fontWeight: 700, cursor: "pointer" };
const cell: React.CSSProperties = { padding: 10, borderBottom: "1px solid #f1f5f9" };

export default function MediaAdmin() {
  const { getToken } = useAuth();
  const qc = useQueryClient();
  const [blog, setBlog] = useState(emptyBlog);
  const [editing, setEditing] = useState<string | null>(null);
  const [video, setVideo] = useState(emptyVideo);

  const call = async (path: string, method = "GET", body?: unknown) => {
    const token = await getToken();
    const res = await fetch(`${API}${path}`, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  };

  const blogs = useQuery<Blog[]>({ queryKey: ["admin-blogs"], queryFn: () => call("/media/admin/blogs") });
  const videos = useQuery<Video[]>({ queryKey: ["admin-videos"], queryFn: () => call("/media/admin/videos") });

  const saveBlog = useMutation({
    mutationFn: () => (editing ? call(`/media/admin/blogs/${editing}`, "PUT", blog) : call("/media/admin/blogs", "POST", blog)),
    onSuccess: () => {
      toast.success(editing ? "Blog updated" : "Blog published");
      setBlog(emptyBlog);
      setEditing(null);
      qc.invalidateQueries({ queryKey: ["admin-blogs"] });
    },
    onError: () => toast.error("Could not save the blog."),
  });

  const deleteBlog = useMutation({
    mutationFn: (slug: string) => call(`/media/admin/blogs/${slug}`, "DELETE"),
    onSuccess: () => {
      toast.success("Blog deleted");
      qc.invalidateQueries({ queryKey: ["admin-blogs"] });
    },
  });

  const saveVideo = useMutation({
    mutationFn: () => call("/media/admin/videos", "POST", video),
    onSuccess: () => {
      toast.success("Video added");
      setVideo(emptyVideo);
      qc.invalidateQueries({ queryKey: ["admin-videos"] });
    },
    onError: () => toast.error("Could not add the video."),
  });

  const deleteVideo = useMutation({
    mutationFn: (id: string) => call(`/media/admin/videos/${id}`, "DELETE"),
    onSuccess: () => {
      toast.success("Video deleted");
      qc.invalidateQueries({ queryKey: ["admin-videos"] });
    },
  });

  const b = (k: keyof typeof emptyBlog) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setBlog({ ...blog, [k]: e.target.value });
  const v = (k: keyof typeof emptyVideo) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setVideo({ ...video, [k]: e.target.value });

  return (
    <>
      <div style={box}>
        <h2 style={{ marginTop: 0 }}>{editing ? "Edit Blog Post" : "Write a New Blog Post"}</h2>
        <div style={{ display: "grid", gap: 12 }}>
          <label>
            Title *
            <input style={input} value={blog.title} onChange={b("title")} />
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
            <label>
              Category
              <input style={input} value={blog.category} onChange={b("category")} placeholder="e.g. Cybersecurity" />
            </label>
            <label>
              Cover image link
              <input style={input} value={blog.image} onChange={b("image")} placeholder="https://..." />
            </label>
          </div>
          <label>
            Short summary (shows on the blog card)
            <textarea style={{ ...input, minHeight: 70 }} value={blog.excerpt} onChange={b("excerpt")} />
          </label>
          <label>
            Full article (leave an empty line between paragraphs)
            <textarea style={{ ...input, minHeight: 260 }} value={blog.content} onChange={b("content")} />
          </label>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" checked={blog.published} onChange={(e) => setBlog({ ...blog, published: e.target.checked })} />
            Published (untick to save as a hidden draft)
          </label>
        </div>
        <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
          <button style={btn} disabled={!blog.title || saveBlog.isPending} onClick={() => saveBlog.mutate()}>
            {saveBlog.isPending ? "Saving…" : editing ? "Update blog" : "Publish blog"}
          </button>
          {editing && (
            <button style={{ ...btn, background: "#64748b" }} onClick={() => { setEditing(null); setBlog(emptyBlog); }}>
              Cancel
            </button>
          )}
        </div>

        <h3 style={{ marginTop: 30 }}>All blog posts</h3>
        {blogs.isError && <p style={{ color: "#dc2626" }}>Could not load blogs.</p>}
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <tbody>
            {(blogs.data ?? []).map((p) => (
              <tr key={p.slug}>
                <td style={cell}>
                  <strong>{p.title}</strong>
                  {!p.published && <span style={{ marginLeft: 8, color: "#f59e0b" }}>(Draft)</span>}
                </td>
                <td style={cell}>{p.category}</td>
                <td style={{ ...cell, whiteSpace: "nowrap", textAlign: "right" }}>
                  <a href={`/blog/${p.slug}`} target="_blank" rel="noreferrer" style={{ marginRight: 10 }}>View</a>
                  <button
                    style={{ marginRight: 8, cursor: "pointer" }}
                    onClick={() => {
                      setEditing(p.slug);
                      setBlog({ title: p.title, excerpt: p.excerpt, content: p.content, image: p.image, category: p.category, published: p.published });
                    }}
                  >
                    Edit
                  </button>
                  <button style={{ color: "#dc2626", cursor: "pointer" }} onClick={() => confirm(`Delete "${p.title}"?`) && deleteBlog.mutate(p.slug)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {blogs.data?.length === 0 && (
              <tr>
                <td style={{ ...cell, color: "#64748b" }}>No blog posts yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={box}>
        <h2 style={{ marginTop: 0 }}>Add a Video</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
          <label>
            Title *
            <input style={input} value={video.title} onChange={v("title")} />
          </label>
          <label>
            YouTube link *
            <input style={input} value={video.youtube_url} onChange={v("youtube_url")} placeholder="https://www.youtube.com/watch?v=..." />
          </label>
        </div>
        <label style={{ display: "block", marginTop: 12 }}>
          Short description
          <textarea style={{ ...input, minHeight: 70 }} value={video.description} onChange={v("description")} />
        </label>
        <button style={{ ...btn, marginTop: 16 }} disabled={!video.title || !video.youtube_url || saveVideo.isPending} onClick={() => saveVideo.mutate()}>
          {saveVideo.isPending ? "Saving…" : "Add video"}
        </button>

        <h3 style={{ marginTop: 30 }}>All videos</h3>
        {videos.isError && <p style={{ color: "#dc2626" }}>Could not load videos.</p>}
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <tbody>
            {(videos.data ?? []).map((x) => (
              <tr key={x.video_id}>
                <td style={cell}><strong>{x.title}</strong></td>
                <td style={cell}>
                  <a href={x.youtube_url} target="_blank" rel="noreferrer">Open on YouTube</a>
                </td>
                <td style={{ ...cell, textAlign: "right" }}>
                  <button style={{ color: "#dc2626", cursor: "pointer" }} onClick={() => confirm(`Delete "${x.title}"?`) && deleteVideo.mutate(x.video_id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {videos.data?.length === 0 && (
              <tr>
                <td style={{ ...cell, color: "#64748b" }}>No videos yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}