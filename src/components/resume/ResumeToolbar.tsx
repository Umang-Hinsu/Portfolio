import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  MoveHorizontal,
  type LucideIcon,
} from "lucide-react";
import { resume } from "../../data/resume";

interface Props {
  downloadUrl: string;
  page: number;
  total: number;
  zoom: number;
  expanded: boolean;
  changePage: (next: number) => void;
  changeZoom: (next: number) => void;
  toggle: () => void;
}
function Tool({
  label,
  icon: Icon,
  disabled,
  action,
}: {
  label: string;
  icon: LucideIcon;
  disabled?: boolean;
  action: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={action}
    >
      <Icon aria-hidden="true" />
    </button>
  );
}
export default function ResumeToolbar({
  downloadUrl,
  page,
  total,
  zoom,
  expanded,
  changePage,
  changeZoom,
  toggle,
}: Props) {
  return (
    <div className="pdf-tools" role="group" aria-label="PDF controls">
      <span className="pdf-file">{resume.fileName}</span>
      <div>
        <Tool
          label="Previous page"
          icon={ChevronLeft}
          disabled={page <= 1}
          action={() => changePage(page - 1)}
        />
        <span aria-live="polite">
          {" "}
          {page} / {total}{" "}
        </span>
        <Tool
          label="Next page"
          icon={ChevronRight}
          disabled={page >= total}
          action={() => changePage(page + 1)}
        />
      </div>
      <div>
        <Tool
          label="Zoom out"
          icon={ZoomOut}
          disabled={zoom <= 50}
          action={() => changeZoom(zoom - 25)}
        />
        <span aria-live="polite">{zoom}%</span>
        <Tool
          label="Zoom in"
          icon={ZoomIn}
          disabled={zoom >= 250}
          action={() => changeZoom(zoom + 25)}
        />
        <Tool
          label="Fit to width"
          icon={MoveHorizontal}
          action={() => changeZoom(100)}
        />
      </div>
      <div className="pdf-actions">
        <Tool
          label={expanded ? "Exit expanded view" : "Expand viewer"}
          icon={expanded ? Minimize2 : Maximize2}
          action={toggle}
        />
        <a
          aria-label="Open PDF in new tab"
          href={resume.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink aria-hidden="true" />
        </a>
        <a
          aria-label="Download PDF"
          href={downloadUrl}
          download={resume.downloadName}
        >
          <Download aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
