import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import ResumeToolbar from "./ResumeToolbar";

pdfjs.GlobalWorkerOptions.workerSrc = worker;

interface Props {
  source: string;
  onValid: () => void;
  onInvalid: () => void;
}
export default function ResumeViewer({ source, onValid, onInvalid }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [expanded, setExpanded] = useState(false);
  const [failure, setFailure] = useState(false);
  const [rendering, setRendering] = useState(true);
  const pageWidth = Math.max(1, Math.floor((width * zoom) / 100));

  useLayoutEffect(() => {
    const el = viewport.current!;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width)),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    viewport.current?.scrollTo(0, 0);
    setFailure(false);
    setRendering(true);
  }, [page, pageWidth]);

  useEffect(() => {
    if (!expanded) return;
    // Isolate the expanded panel while preserving the loaded PDF and current page.
    const siblings: HTMLElement[] = [];
    for (
      let current: HTMLElement | null = frame.current;
      current && current !== document.body;
      current = current.parentElement
    ) {
      for (const sibling of current.parentElement!.children) {
        if (
          sibling !== current &&
          sibling instanceof HTMLElement &&
          !sibling.inert
        ) {
          sibling.inert = true;
          siblings.push(sibling);
        }
      }
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setExpanded(false);
    }
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      siblings.forEach((el) => (el.inert = false));
    };
  }, [expanded]);
  const fail = () => {
    setFailure(true);
    setRendering(false);
  };
  return (
    <div
      className="pdf-frame"
      ref={frame}
      data-expanded={expanded}
      role={expanded ? "dialog" : "region"}
      aria-modal={expanded || undefined}
      aria-label="Resume preview"
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey || !total) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          if (zoom > 100 && e.target === viewport.current) return;
          e.preventDefault();
          setPage((p) =>
            Math.min(total, Math.max(1, p + (e.key === "ArrowRight" ? 1 : -1))),
          );
        }
      }}
    >
      {total > 0 && (
        <ResumeToolbar
          downloadUrl={source}
          page={page}
          total={total}
          zoom={zoom}
          changePage={setPage}
          changeZoom={setZoom}
          expanded={expanded}
          toggle={() => setExpanded((v) => !v)}
        />
      )}
      <div
        className="pdf-scroll"
        tabIndex={0}
        ref={viewport}
        aria-label="Scrollable PDF page"
        role="region"
      >
        <Document
          file={source}
          loading={null}
          error={null}
          externalLinkTarget="_blank"
          externalLinkRel="noopener noreferrer"
          onPassword={onInvalid}
          onLoadError={onInvalid}
          onSourceError={onInvalid}
          onLoadSuccess={(pdf) => {
            setTotal(pdf.numPages);
            onValid();
          }}
          onItemClick={({ pageNumber }) => {
            if (pageNumber) setPage(pageNumber);
          }}
        >
          {width > 0 && !failure && (
            <Page
              pageNumber={page}
              width={pageWidth}
              loading={null}
              error={null}
              devicePixelRatio={Math.min(
                window.devicePixelRatio,
                2,
                3200 / pageWidth,
              )}
              onLoadError={fail}
              onRenderError={fail}
              onRenderSuccess={() => setRendering(false)}
            />
          )}
        </Document>
        {failure && (
          <p role="status">
            Unable to render this page. Open the PDF in a new tab or download
            it.
          </p>
        )}
      </div>
      {rendering && (
        <span className="pdf-progress" role="status">
          {total ? "Rendering page…" : "Loading resume…"}
        </span>
      )}
    </div>
  );
}
