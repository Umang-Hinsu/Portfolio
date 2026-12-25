import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Download, FileText } from "lucide-react";
import { resume } from "../data/resume";
import "../styles/resume.css";

const Viewer = lazy(() => import("../components/resume/ResumeViewer"));

export default function Resume() {
  const reduced = useReducedMotion();
  const [file, setFile] = useState<string>();
  const [status, setStatus] = useState<
    "loading" | "ready" | "missing" | "invalid"
  >("loading");
  useEffect(() => {
    const controller = new AbortController();
    let url: string | undefined;
    async function load() {
      try {
        const response = await fetch(resume.fileUrl, {
          signal: controller.signal,
          cache: "no-cache",
        });
        // Static hosts sometimes return the app shell for a missing PDF.
        if (
          !response.ok ||
          response.headers.get("content-type")?.includes("text/html")
        ) {
          setStatus("missing");
          return;
        }
        const blob = await response.blob();
        if (!(await blob.slice(0, 1024).text()).includes("%PDF-")) {
          setStatus("invalid");
          return;
        }
        if (controller.signal.aborted) return;
        url = URL.createObjectURL(blob);
        setFile(url);
      } catch {
        if (!controller.signal.aborted) setStatus("missing");
      }
    }
    void load();
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, []);
  const download = (
    <>
      <Download size={19} aria-hidden="true" />
      Download Resume
    </>
  );
  const loading = (
    <p className="resume-state" role="status">
      Loading resume…
    </p>
  );
  return (
    <div className="wrap resume-page">
      <motion.div
        className="resume-heading"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <h1>
            Resume<strong>.</strong>
          </h1>
          <p>A closer look at my education, technical skills, and projects.</p>
        </div>
        {status === "ready" ? (
          <a
            className="resume-download"
            href={file}
            download={resume.downloadName}
          >
            {download}
          </a>
        ) : (
          <button className="resume-download" disabled>
            {download}
          </button>
        )}
      </motion.div>
      {status === "missing" || status === "invalid" ? (
        <div className="resume-state" role="status">
          <FileText size={36} aria-hidden="true" />
          {status === "missing"
            ? "Resume is currently unavailable."
            : "This PDF could not be opened."}
        </div>
      ) : file ? (
        <Suspense fallback={loading}>
          <Viewer
            source={file}
            onValid={() => setStatus("ready")}
            onInvalid={() => setStatus("invalid")}
          />
        </Suspense>
      ) : (
        loading
      )}
    </div>
  );
}
