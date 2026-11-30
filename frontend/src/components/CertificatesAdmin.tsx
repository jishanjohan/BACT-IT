import { useState } from "react";
import { useAuth } from "@clerk/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const API = "https://bact-it.vercel.app/api";

type Cert = {
  cert_id: string;
  student_name: string;
  course: string;
  training_type: "CORP" | "ONL" | "OFF";
  issue_date: string;
  batch: string;
  photo_url: string;
  certificate_url: string;
  status: "valid" | "revoked";
};

const TYPES = { CORP: "Corporate", ONL: "Online", OFF: "Offline (Classroom)" };

const empty = {
  student_name: "",
  course: "",
  training_type: "OFF" as Cert["training_type"],
  issue_date: new Date().toISOString().slice(0, 10),
  batch: "",
  photo_url: "",
  certificate_url: "",
};

const input: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid #cbd5e1",
  borderRadius: 8,
  fontSize: 14,
  boxSizing: "border-box",
};

export default function CertificatesAdmin() {
  const { getToken } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState("");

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

  const list = useQuery<Cert[]>({
    queryKey: ["admin-certificates"],
    queryFn: () => call("/certificates/admin/list"),
  });

  const refresh = () => qc.invalidateQueries({ queryKey: ["admin-certificates"] });

  const create = useMutation({
    mutationFn: () => call("/certificates/admin/create", "POST", form),
    onSuccess: (doc: Cert) => {
      toast.success(`Certificate created: ${doc.cert_id}`);
      setForm(empty);
      refresh();
    },
    onError: () => toast.error("Could not create the certificate. Please check the fields."),
  });

  const setStatus = useMutation({
    mutationFn: (c: Cert) => call(`/certificates/admin/${c.cert_id}`, "PATCH", { status: c.status === "valid" ? "revoked" : "valid" }),
    onSuccess: () => {
      toast.success("Status updated");
      refresh();
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => call(`/certificates/admin/${id}`, "DELETE"),
    onSuccess: () => {
      toast.success("Certificate deleted");
      refresh();
    },
  });

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const rows = (list.data ?? []).filter((c) =>
    `${c.cert_id} ${c.student_name} ${c.course}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div style={{ marginTop: 50, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 24 }}>
      <h2 style={{ marginTop: 0 }}>Student Certificates</h2>
      <p style={{ color: "#64748b", marginTop: 0 }}>
        Add a certificate here. A unique ID is created automatically, and students can check it on the Verify page.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
        <label>
          Student name *
          <input style={input} value={form.student_name} onChange={set("student_name")} />
        </label>
        <label>
          Course *
          <input style={input} value={form.course} onChange={set("course")} placeholder="e.g. CCNA" />
        </label>
        <label>
          Training type *
          <select style={input} value={form.training_type} onChange={set("training_type")}>
            {Object.entries(TYPES).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Issue date *
          <input style={input} type="date" value={form.issue_date} onChange={set("issue_date")} />
        </label>
        <label>
          Batch
          <input style={input} value={form.batch} onChange={set("batch")} placeholder="e.g. Batch 05" />
        </label>
        <label>
          Student photo link
          <input style={input} value={form.photo_url} onChange={set("photo_url")} placeholder="https://..." />
        </label>
        <label>
          Certificate file link (PDF or image)
          <input style={input} value={form.certificate_url} onChange={set("certificate_url")} placeholder="https://..." />
        </label>
      </div>

      <button
        onClick={() => create.mutate()}
        disabled={!form.student_name || !form.course || create.isPending}
        style={{ marginTop: 16, background: "#2563eb", color: "#fff", border: "none", padding: "11px 22px", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}
      >
        {create.isPending ? "Saving…" : "Create certificate"}
      </button>

      <hr style={{ margin: "28px 0", border: "none", borderTop: "1px solid #e2e8f0" }} />

      <input style={{ ...input, maxWidth: 360 }} placeholder="Search by ID, name or course" value={search} onChange={(e) => setSearch(e.target.value)} />

      {list.isLoading && <p>Loading…</p>}
      {list.isError && <p style={{ color: "#dc2626" }}>Could not load certificates.</p>}

      <div style={{ overflowX: "auto", marginTop: 14 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", background: "#f8fafc" }}>
              {["Certificate ID", "Student", "Course", "Type", "Issued", "Status", ""].map((h) => (
                <th key={h} style={{ padding: 10, borderBottom: "1px solid #e2e8f0" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.cert_id}>
                <td style={{ padding: 10, borderBottom: "1px solid #f1f5f9", fontFamily: "monospace" }}>
                  {c.cert_id}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(c.cert_id);
                      toast.success("ID copied");
                    }}
                    style={{ marginLeft: 6, border: "none", background: "none", color: "#2563eb", cursor: "pointer" }}
                  >
                    Copy
                  </button>
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f1f5f9" }}>{c.student_name}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #f1f5f9" }}>{c.course}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #f1f5f9" }}>{TYPES[c.training_type]}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #f1f5f9" }}>{c.issue_date}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #f1f5f9", color: c.status === "valid" ? "#16a34a" : "#dc2626", fontWeight: 700 }}>
                  {c.status === "valid" ? "Valid" : "Revoked"}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f1f5f9", whiteSpace: "nowrap" }}>
                  <button onClick={() => setStatus.mutate(c)} style={{ marginRight: 8, cursor: "pointer" }}>
                    {c.status === "valid" ? "Revoke" : "Restore"}
                  </button>
                  <button
                    onClick={() => confirm(`Delete ${c.cert_id}?`) && remove.mutate(c.cert_id)}
                    style={{ color: "#dc2626", cursor: "pointer" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {list.data && rows.length === 0 && (
              <tr>
                <td colSpan={7} style={{ padding: 16, color: "#64748b" }}>
                  No certificates yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}