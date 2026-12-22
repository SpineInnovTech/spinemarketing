"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import mediaStyles from "./responsive-media.module.css";
import { WorkbenchCapturePreview, type CaptureFrame } from "./workbench-capture-preview";

// Captures whose pixels show "Hermes" or "Governed … execution" are not shown: the
// Document, Context graph, Block library and expanded-sidebar captures (native-shell/
// document, graph, blocks and navigation-*). Captures are never edited, so those frames
// are left out (see docs/WORKBENCH-SCREENSHOT-PROVENANCE.md). The remaining captures
// still show product UI wording such as "Work projection" and the old
// "by Spine InnovLabs" byline; replacing that needs new captures.
const views = [
  { id: "database", label: "Database", title: "Records, as a table.", detail: "Review a renewal contract and expansion opportunity with status, stage and owner." },
  { id: "library", label: "Workbench library", title: "Start from a template.", detail: "Browse domain templates, Canvas presets and UI components in the same shell." },
  { id: "sidebar", label: "Sidebar structure", title: "The application’s complete navigation structure.", detail: "Home, My Work, Communications, Personal, Work, Platform and Administration keep their native order. The groups are closed in this capture; what each one holds is listed here." },
].map((item, index) => ({ ...item, step: String(index + 1).padStart(2, "0") }));
type CanvasViewId = "database" | "library" | "sidebar";
const frameCount = String(views.length).padStart(2, "0");

const sidebarGroups = [
  { label: "My Work", detail: "Inbox, Tasks, My Queue, Approvals, Notifications, Recent Work and Favorites." },
  { label: "Communications", detail: "Activity Feed, Email, Calendar, Meetings, Chat, Calls and Shared Documents." },
  { label: "Personal", detail: "Notes, Knowledge Base, Brainstorming Sessions and Activity." },
  { label: "Work", detail: "All Work followed by the native Account Success package: CS Today, account and health views, contacts, meetings, success plans, risks and business context. Planned entries keep their inactive state." },
  { label: "Platform", detail: "The product sidebar's Platform group: connections, Spine, and how work runs. It includes knowledge, memory, automation, approval, and what you can watch." },
  { label: "Administration", detail: "The native Organization and Controls subsections for the QA administrator profile. Access in the application depends on the signed-in user’s permissions." },
] as const;

const choiceStyle = "min-h-11 rounded-lg px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FE8]";

// Every frame uses a capture checked free of "Hermes" and "Governed … execution". The
// sidebar frame shows the Database capture in full: all seven groups and the account menu.
const imageKeys: Record<CanvasViewId, string> = {
  database: "database",
  library: "library",
  sidebar: "database",
};

const desktopFrames: Record<CanvasViewId, CaptureFrame> = {
  database: [275, 210, 1285, 535],
  library: [255, 120, 1320, 440],
  sidebar: [0, 0, 1600, 880],
};

const mobileFrames: Record<CanvasViewId, CaptureFrame> = {
  database: [480, 330, 880, 420],
  library: [290, 145, 760, 390],
  sidebar: [0, 150, 360, 480],
};

export function WorkbenchCanvasShowcase() {
  const [active, setActive] = useState<CanvasViewId>("database");
  const [expanded, setExpanded] = useState(false);
  const [actualSize, setActualSize] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const activeIndex = Math.max(0, views.findIndex(item => item.id === active));
  const view = views[activeIndex] ?? views[0];
  const imagePath = `/images/workbench/native-shell/${imageKeys[active]}-20261015.webp`;
  const imageHeight = 1100;
  const imageLabel = view.label;

  const stepCanvasView = (delta: number) => {
    const nextIndex = (activeIndex + delta + views.length) % views.length;
    setActive(views[nextIndex].id as CanvasViewId);
  };

  useEffect(() => {
    for (const key of new Set(Object.values(imageKeys))) {
      const img = new window.Image();
      img.src = `/images/workbench/native-shell/${key}-20261015.webp`;
    }
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [expanded]);

  return (
    <div className="mt-8 scroll-mt-24" id="workbench-canvas">
      <div className="overflow-hidden rounded-2xl border border-[#CBE5FA] bg-white shadow-[0_14px_40px_rgba(0,111,232,0.06)]">
        <div className="border-b border-[#D6E8F8] bg-[#F0F8FF] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Workbench view selection">
              {views.map(({ id, step, label }) => (
                <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id as CanvasViewId)} className={`${choiceStyle} inline-flex items-center gap-2 transition-all ${active === id ? "bg-[#006FE8] text-white shadow-xs" : "border border-[#CBE5FA] bg-white text-[#315775] hover:bg-[#EBF7FF]"}`}>
                  <span className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${active === id ? "bg-white/20 text-white" : "bg-[#EBF7FF] text-[#006FE8]"}`}>
                    {step}
                  </span>
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="mr-1 rounded-full border border-[#BBDDF8] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#006FE8]">
                Frame {view.step} / {frameCount}
              </span>
              <button
                type="button"
                onClick={() => stepCanvasView(-1)}
                aria-label="Previous Canvas frame"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBE5FA] bg-white text-[#082B5E] transition-colors hover:bg-[#EBF7FF] hover:text-[#006FE8]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => stepCanvasView(1)}
                aria-label="Next Canvas frame"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBE5FA] bg-white text-[#082B5E] transition-colors hover:bg-[#EBF7FF] hover:text-[#006FE8]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
        <figure>
          <figcaption className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D6E8F8] bg-white px-5 py-4">
            <div className="min-w-0 flex-1 basis-64" aria-live="polite" aria-atomic="true">
              <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[#006FE8]">
                <span className="rounded bg-[#EBF7FF] px-2 py-0.5 font-mono">Storyboard {view.step}</span>
                <span>{view.label}</span>
              </div>
              <h3 className="text-[length:var(--marketing-card-size)] font-semibold leading-snug text-[#082B5E]">{view.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#4E607A]">{view.detail}</p>
              {active === "sidebar" && (
                <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm leading-6 text-[#315775] sm:grid-cols-2">
                  {sidebarGroups.map(({ label, detail }) => (
                    <div key={label}>
                      <dt className="font-semibold text-[#082B5E]">{label}</dt>
                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <button type="button" onClick={() => { setActualSize(false); setExpanded(true); }} className={`${choiceStyle} inline-flex items-center gap-2 border border-[#CBE5FA] bg-[#F0F8FF] text-[#006FE8] hover:bg-[#EBF7FF]`}>
              <Maximize2 className="h-4 w-4" aria-hidden />Enlarge view
            </button>
          </figcaption>
          <button type="button" onClick={() => { setActualSize(false); setExpanded(true); }} aria-label={`Enlarge ${imageLabel} application capture`} className="block w-full cursor-zoom-in bg-[#F0F8FF] p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#006FE8] sm:p-3">
            <div className="overflow-hidden rounded-xl border border-[#D6E8F8] bg-white shadow-2xs">
              <WorkbenchCapturePreview src={imagePath} alt={`Captured SpineWorkspace frontend: ${imageLabel}. Enlarge to inspect the complete application shell and QA account menu.`} height={imageHeight} desktop={desktopFrames[active]} mobile={mobileFrames[active]} eager />
            </div>
          </button>
        </figure>
      </div>
      <details className="mt-4 text-xs leading-6 text-[#596F89]">
        <summary className="w-fit cursor-pointer rounded-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FE8]">About these captures</summary>
        <p className="mt-2 max-w-3xl">Native application components composed locally with existing QA fixture records. Populated Canvas captures use the component’s record input; the routed page does not yet supply them. Canvas composition edits are local to the view; saved layouts are not demonstrated. Sync and host badges do not verify connections or completed actions.</p>
      </details>
      {expanded && (
        <dialog ref={dialogRef} onClose={() => setExpanded(false)} aria-labelledby={titleId} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }} className="fixed inset-0 z-50 m-0 h-dvh max-h-none w-screen max-w-none bg-[#082B5E]/85 p-2 backdrop-blur-sm sm:p-5">
          <div className="mx-auto flex h-full max-w-[1700px] flex-col overflow-hidden rounded-xl bg-white">
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#D9E8F4] px-3 py-2 sm:px-5">
              <h3 id={titleId} className="text-sm font-semibold text-[#082B5E]">Live Workbench Views · {imageLabel}</h3>
              <div className="flex items-center gap-2">
                <button type="button" aria-pressed={actualSize} onClick={() => setActualSize(size => !size)} className={`${choiceStyle} border border-[#CCE3F5] text-[#005CBF]`}>{actualSize ? "Fit to screen" : "Actual size"}</button>
                <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close enlarged application view" className={`${choiceStyle} inline-flex min-w-11 items-center justify-center text-[#315775] hover:bg-[#EBF5FF]`}><X className="h-5 w-5" aria-hidden /></button>
              </div>
            </div>
            <div tabIndex={0} role="region" aria-label="Scrollable application capture" className={`${actualSize ? "" : mediaStyles.fitRegion} min-h-0 flex-1 overflow-auto bg-[#F0F8FF] p-2 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#006FE8]`}>
              <img src={imagePath} alt={`Full ${imageLabel} capture from the application components with QA fixture data.`} width={1600} height={imageHeight} className={actualSize ? "h-auto w-[1600px] max-w-none" : mediaStyles.fitImage} />
            </div>
            <p className="shrink-0 border-t border-[#D9E8F4] px-3 py-2 text-xs leading-5 text-[#596F89]">QA fixture capture. Choose Actual size and scroll to read the full sidebar and view.</p>
          </div>
        </dialog>
      )}
    </div>
  );
}
