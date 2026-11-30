import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { BadgeCheck, Building2, Globe, School, Search, ShieldCheck, XCircle } from "lucide-react";
import { apiGet, ApiError } from "@/lib/api";

type Certificate = {
  cert_id: string;
  student_name: string;
  course: string;
  training_type: string;
  training_type_name?: string;
  issue_date: string;
  batch?: string;
  photo_url?: string;
  certificate_url?: string;
  status: "valid" | "revoked";
};

const examples = [
  { icon: Building2, label: "Corporate", sample: "BACT-CORP-2026-XXXXXX" },
  { icon: Globe, label: "Online", sample: "BACT-ONL-2026-XXXXXX" },
  { icon: School, label: "Offline (Classroom)", sample: "BACT-OFF-2026-XXXXXX" },
];

export default function VerifyCertificate() {
  const [params, setParams] = useSearchParams();
  const [id, setId] = useState(params.get("id") ?? "");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Certificate | null>(null);
  const [error, setError] = useState("");

  const verify = async (value: string) => {
    const clean = value.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await apiGet<Certificate>(`/certificates/verify/${encodeURIComponent(clean)}`);
      setResult(data);
      setParams({ id: clean }, { replace: true });
    } catch (e) {
      setError(e instanceof ApiError && e.status === 404
        ? "No certificate found with this ID. Please check the ID and try again."
        : "Something went wrong. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initial = params.get("id");
    if (initial) verify(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    verify(id);
  };

  return (
    <div className="verify-page" data-testid="verify-page">
      <style>{verifyCss}</style>

      <section className="verify-hero">
        <div className="page-container verify-hero-inner">
          <span className="verify-eyebrow">BACT IT Certificate Registry</span>
          <h1>Verify Training Certificates &amp; Student IDs</h1>
          <p>
            Employers, institutions and HR teams can confirm that a BACT IT certificate is genuine. Enter the
            certificate or student ID printed on the certificate.
          </p>

          <form className="verify-form" onSubmit={onSubmit}>
            <input
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="e.g. BACT-CORP-2026-123456"
              aria-label="Certificate ID"
              data-testid="verify-input"
            />
            <button type="submit" disabled={loading} data-testid="verify-button">
              <Search size={18} aria-hidden="true" /> {loading ? "Checking..." : "Verify"}
            </button>
          </form>

          <div className="verify-examples">
            {examples.map(({ icon: Icon, label, sample }) => (
              <span key={label}><Icon size={15} aria-hidden="true" /> {label}: {sample}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="page-container verify-result-wrap">
        {error && (
          <div className="verify-card verify-error" data-testid="verify-error">
            <XCircle size={28} aria-hidden="true" />
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className={`verify-card ${result.status === "valid" ? "is-valid" : "is-revoked"}`} data-testid="verify-result">
            <div className="verify-status">
              {result.status === "valid" ? (
                <><BadgeCheck size={26} aria-hidden="true" /> Verified: this certificate is genuine</>
              ) : (
                <><XCircle size={26} aria-hidden="true" /> This certificate has been revoked</>
              )}
            </div>
            <div className="verify-details">
              {result.photo_url && <img src={result.photo_url} alt={result.student_name} className="verify-photo" />}
              <dl>
                <dt>Name</dt><dd>{result.student_name}</dd>
                <dt>Certificate ID</dt><dd>{result.cert_id}</dd>
                <dt>Course</dt><dd>{result.course}</dd>
                <dt>Training type</dt><dd>{result.training_type_name || result.training_type}</dd>
                {result.batch && (<><dt>Batch</dt><dd>{result.batch}</dd></>)}
                <dt>Issue date</dt><dd>{result.issue_date}</dd>
              </dl>
            </div>
            {result.certificate_url && (
              <a href={result.certificate_url} target="_blank" rel="noreferrer" className="verify-cert-link">
                <img src={result.certificate_url} alt={`Certificate of ${result.student_name}`} />
              </a>
            )}
          </div>
        )}
      </section>

      <section className="page-container verify-features">
        <article>
          <ShieldCheck size={24} aria-hidden="true" />
          <h3>Official Registry</h3>
          <p>Every certificate is recorded in the BACT IT database at the time it is issued.</p>
        </article>
        <article>
          <BadgeCheck size={24} aria-hidden="true" />
          <h3>Instant Employer Check</h3>
          <p>HR teams can confirm a candidate&apos;s training in seconds, with no emails or phone calls needed.</p>
        </article>
        <article>
          <School size={24} aria-hidden="true" />
          <h3>Earned, Not Given</h3>
          <p>Certificates are issued only after the trainee completes the course and its practical work.</p>
        </article>
      </section>
    </div>
  );
}

const verifyCss = `
.verify-hero { background: linear-gradient(135deg, #0b2345 0%, #0e3a6b 60%, #00658f 100%); color: #fff; padding: 88px 0 72px; }
.verify-hero-inner { max-width: 820px; text-align: center; }
.verify-eyebrow { display: inline-block; font-size: .8rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #5fd4ff; margin-bottom: 14px; }
.verify-hero h1 { font-size: clamp(1.9rem, 4vw, 3rem); margin: 0 0 16px; color: #fff; line-height: 1.15; }
.verify-hero p { color: rgba(255,255,255,.85); font-size: 1.05rem; line-height: 1.7; margin: 0 0 32px; }
.verify-form { display: flex; gap: 10px; background: #fff; padding: 8px; border-radius: 999px; box-shadow: 0 20px 50px rgba(0,0,0,.25); }
.verify-form input { flex: 1; border: none; outline: none; padding: 12px 20px; font-size: 1rem; border-radius: 999px; color: #0b2345; text-transform: uppercase; }
.verify-form button { display: inline-flex; align-items: center; gap: 8px; border: none; background: #00a3e0; color: #fff; font-weight: 700; padding: 12px 26px; border-radius: 999px; cursor: pointer; transition: transform .2s ease; }
.verify-form button:hover { transform: translateY(-2px); }
.verify-form button:disabled { opacity: .7; cursor: wait; }
.verify-examples { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 20px; font-size: .85rem; }
.verify-examples span { display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,.1); color: rgba(255,255,255,.85); }
.verify-result-wrap { max-width: 820px; margin: -32px auto 0; position: relative; z-index: 2; }
.verify-card { background: #fff; border-radius: 20px; padding: 28px; box-shadow: 0 20px 50px rgba(11,35,69,.15); animation: verifyIn .4s ease both; }
.verify-error { display: flex; align-items: center; gap: 14px; color: #b42318; border: 1px solid #fecdca; }
.verify-error p { margin: 0; }
.verify-status { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 1.1rem; padding-bottom: 18px; margin-bottom: 18px; border-bottom: 1px solid #eef2f7; }
.is-valid .verify-status { color: #067647; }
.is-revoked .verify-status { color: #b42318; }
.verify-details { display: flex; gap: 24px; align-items: flex-start; flex-wrap: wrap; }
.verify-photo { width: 110px; height: 110px; object-fit: cover; border-radius: 16px; }
.verify-details dl { display: grid; grid-template-columns: max-content 1fr; gap: 8px 20px; margin: 0; flex: 1; }
.verify-details dt { color: #5b6b80; }
.verify-details dd { margin: 0; font-weight: 600; color: #0b2345; }
.verify-cert-link img { width: 100%; margin-top: 22px; border-radius: 12px; border: 1px solid #eef2f7; }
.verify-features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; padding: 72px 0; }
.verify-features article { padding: 28px; border-radius: 18px; border: 1px solid #e6edf5; transition: transform .3s ease, box-shadow .3s ease; }
.verify-features article:hover { transform: translateY(-6px); box-shadow: 0 16px 36px rgba(11,35,69,.1); }
.verify-features svg { color: #00a3e0; }
.verify-features h3 { margin: 12px 0 8px; color: #0b2345; }
.verify-features p { margin: 0; color: #5b6b80; line-height: 1.6; }
@keyframes verifyIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@media (max-width: 760px) {
  .verify-form { flex-direction: column; border-radius: 20px; }
  .verify-features { grid-template-columns: 1fr; }
}
`;