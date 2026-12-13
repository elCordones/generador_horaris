import React, { useEffect, useRef, useState } from "react";
import {
  History,
  X,
  RefreshCw,
  CheckCircle2,
  Download,
  WifiOff,
  Info,
  ShieldCheck
} from "lucide-react";
import { APP_VERSION, APP_CHANGELOG, isNewerVersion } from "../utils/changelog";

export default function ChangelogModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const panelRef = useRef(null);
  const [updateStatus, setUpdateStatus] = useState("idle"); // 'idle' | 'checking' | 'up-to-date' | 'update-available' | 'local-file' | 'offline' | 'updating'
  const [remoteVersion, setRemoteVersion] = useState(null);

  // Sync native <dialog> modal state with isOpen prop
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Progressive fallback for browsers without native <dialog closedby="any"> (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutsidePanel = (e) => {
      const panel = panelRef.current;
      if (!panel) return false;
      const r = panel.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e) => {
      pressedOutside = isOutsidePanel(e);
    };
    const handlePointerUp = (e) => {
      if (pressedOutside && isOutsidePanel(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleCheckUpdates = async () => {
    if (window.location.protocol === "file:") {
      setUpdateStatus("local-file");
      return;
    }

    setUpdateStatus("checking");

    try {
      let swUpdatePending = false;
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          await reg.update();
          if (reg.waiting || reg.installing) {
            swUpdatePending = true;
          }
        }
      }

      const resp = await fetch(`./version.json?t=${Date.now()}`, {
        cache: "no-store"
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const remote = await resp.json();
      const fetchedVer = remote?.version ? String(remote.version) : APP_VERSION;

      if (isNewerVersion(fetchedVer, APP_VERSION) || swUpdatePending) {
        setRemoteVersion(fetchedVer);
        setUpdateStatus("update-available");
      } else {
        setRemoteVersion(fetchedVer);
        setUpdateStatus("up-to-date");
      }
    } catch {
      setUpdateStatus("offline");
    }
  };

  const handleApplyUpdate = async () => {
    setUpdateStatus("updating");

    try {
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg?.waiting) {
          reg.waiting.postMessage({ type: "SKIP_WAITING" });
        }
      }
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch (e) {
      console.warn("Avís en actualitzar memòria cau:", e);
    }

    window.location.reload();
  };

  const renderUpdateStatusMessage = () => {
    switch (updateStatus) {
      case "checking":
        return (
          <p className="text-xs text-blue-300 mt-0.5 flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
            <span>Comprovant connexió i última versió publicada...</span>
          </p>
        );
      case "updating":
        return (
          <p className="text-xs text-blue-300 mt-0.5 flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
            <span>Descarregant la nova versió i renovant la memòria cau...</span>
          </p>
        );
      case "update-available":
        return (
          <p className="text-xs text-amber-300 mt-0.5 flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Nova versió disponible:{" "}
              <strong className="font-mono text-white">v{remoteVersion}</strong>{" "}
              (actual: <span className="font-mono">v{APP_VERSION}</span>).
            </span>
          </p>
        );
      case "up-to-date":
        return (
          <p className="text-xs text-emerald-300 mt-0.5 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Tens l&apos;última versió publicada instal·lada (
              <strong className="font-mono">v{APP_VERSION}</strong>).
            </span>
          </p>
        );
      case "local-file":
        return (
          <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
            <span>
              Estàs executant l&apos;aplicació en local (<code>file://</code>). Versió actual:{" "}
              <strong className="font-mono text-white">v{APP_VERSION}</strong>.
            </span>
          </p>
        );
      case "offline":
        return (
          <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
            <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>
              No s&apos;ha pogut comprovar en línia (sense connexió o entorn local). L&apos;aplicació continua funcionant 100 % al navegador.
            </span>
          </p>
        );
      default:
        return (
          <p className="text-xs text-slate-400 mt-0.5">
            Comprova si hi ha una versió més recent publicada a GitHub Pages.
          </p>
        );
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="changelog-modal-title"
      onClose={onClose}
      className="m-auto w-full max-w-3xl bg-transparent p-3 sm:p-5 text-slate-100 backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm"
    >
      <div
        ref={panelRef}
        className="bg-slate-800 border border-slate-700 rounded-2xl w-full p-5 sm:p-6 shadow-2xl max-h-[90vh] flex flex-col gap-4"
      >
        {/* Pinned Header */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-3.5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl text-white shadow-md shrink-0">
              <History className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 id="changelog-modal-title" className="text-lg font-bold text-white">
                Historial de Versions i Actualitzacions
              </h2>
              <p className="text-xs text-slate-400">
                Versió instal·lada actualment:{" "}
                <strong className="font-mono text-blue-300">v{APP_VERSION}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tancar l'historial de versions"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Update Checker Box */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/90 border border-slate-700/80 shrink-0">
          <div className="min-w-0 flex-1">
            <strong className="text-xs font-bold text-slate-200 block">
              Estat de l&apos;aplicació (GitHub Pages)
            </strong>
            {renderUpdateStatusMessage()}
          </div>

          <div className="shrink-0">
            {updateStatus === "update-available" ? (
              <button
                type="button"
                onClick={handleApplyUpdate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition shadow-md shadow-emerald-600/20 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Actualitzar ara</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCheckUpdates}
                disabled={updateStatus === "checking" || updateStatus === "updating"}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl transition shadow-sm cursor-pointer disabled:cursor-wait"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${updateStatus === "checking" ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>
                  {updateStatus === "up-to-date" || updateStatus === "offline"
                    ? "Tornar a comprovar"
                    : "Comprovar actualitzacions"}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Changelog Entries */}
        <div className="overflow-y-auto pr-1 flex-1 space-y-3">
          {APP_CHANGELOG.map((entry, idx) => {
            const isLatest = idx === 0;
            return (
              <article
                key={entry.version}
                className={`rounded-xl p-4 border transition ${
                  isLatest
                    ? "border-slate-700 border-l-4 border-l-blue-500 bg-slate-900"
                    : "border-slate-700/80 bg-slate-900/60"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span
                    className={`font-mono text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                      isLatest
                        ? "bg-blue-600 text-white"
                        : "bg-slate-700 text-slate-200"
                    }`}
                  >
                    v{entry.version}
                  </span>
                  {isLatest && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      Actual
                    </span>
                  )}
                  <h3 className="font-bold text-sm text-white">{entry.title}</h3>
                  <time
                    dateTime={entry.date}
                    className="ml-auto text-xs font-mono text-slate-400"
                  >
                    {entry.date}
                  </time>
                </div>

                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300 leading-relaxed">
                  {entry.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Pinned Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-700 pt-3.5 shrink-0">
          <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>
              100 % Client-Side · Les dades del centre a <code>localStorage</code> es conserven en actualitzar.
            </span>
          </p>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-slate-100 rounded-xl transition cursor-pointer"
          >
            Tancar
          </button>
        </div>
      </div>
    </dialog>
  );
}
