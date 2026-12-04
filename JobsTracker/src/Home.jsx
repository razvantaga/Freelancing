import { useCallback, useEffect, useRef, useState } from "react"
import Header from "./components/Header"

import applications from "./lib/applications.json";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getApplications, saveApplications } from "./lib/storage";
import Board from "./components/Board/Board";
import Calendar from "./components/Calendar/Calendar";
import CommandPalette from "./components/CommandPalette";

/**
 * Main App Component
 * 
 * The root component for the Jobs Tracker application.
 * Manages:
 * - Job applications state (fetches from localStorage or uses default data)
 * - Tab navigation between "applications" (Board) and "calendar" (Calendar) views
 * - Passes state to child components (Header, Board, Calendar)
 * 
 * SUGGESTION: Consider adding a settings panel or preferences view as a third tab.
 */
function Home() {
  const [jobApplications, setJobApplications] = useState(() => {
    const storedApplications = getApplications();
    return storedApplications || applications;
  });
  const applicationsRef = useRef(jobApplications);
  const previousApplicationsRef = useRef(null);
  const shortcutRequestIdRef = useRef(0);
  const [canUndo, setCanUndo] = useState(false);
  const [currentTab, setCurrentTab] = useState("applications");
  const [shortcutAction, setShortcutAction] = useState(null);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);

  const updateJobApplications = useCallback((update) => {
    const currentApplications = applicationsRef.current;
    const nextApplications = typeof update === "function"
      ? update(currentApplications)
      : update;

    if (nextApplications === currentApplications) {
      return;
    }

    previousApplicationsRef.current = currentApplications;
    applicationsRef.current = nextApplications;
    setJobApplications(nextApplications);
    setCanUndo(true);
  }, []);

  const undoLastOperation = useCallback(() => {
    const previousApplications = previousApplicationsRef.current;
    if (!previousApplications) return;

    applicationsRef.current = previousApplications;
    previousApplicationsRef.current = null;
    setJobApplications(previousApplications);
    setCanUndo(false);
  }, []);

  const runShortcutAction = useCallback((type, tab) => {
    if (tab) setCurrentTab(tab);
    setShortcutAction({ type, id: ++shortcutRequestIdRef.current });
  }, []);

  const clearShortcutAction = useCallback((id) => {
    setShortcutAction(current => current?.id === id ? null : current);
  }, []);

  const runPaletteCommand = useCallback((command) => {
    setShowCommandPalette(false);

    switch (command) {
      case "new-application":
        runShortcutAction("new-application", "applications");
        break;
      case "new-event":
        runShortcutAction("new-event", "calendar");
        break;
      case "search":
        runShortcutAction("search", "applications");
        break;
      case "applications":
        setCurrentTab("applications");
        break;
      case "calendar":
        setCurrentTab("calendar");
        break;
      case "undo":
        undoLastOperation();
        break;
      case "shortcuts":
        setShowShortcuts(true);
        break;
      default:
        break;
    }
  }, [runShortcutAction, undoLastOperation]);

  useEffect(() => {
    saveApplications(jobApplications);
  }, [jobApplications]);

  useEffect(() => {
    function handleKeyboardShortcut(event) {
      const target = event.target;
      const isEditingText = target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setShowShortcuts(false);
        setShowCommandPalette(current => !current);
        return;
      }

      if (showCommandPalette) {
        if (event.key === "Escape") {
          event.preventDefault();
          setShowCommandPalette(false);
        }
        return;
      }

      if (event.key === "Escape" && showShortcuts) {
        event.preventDefault();
        setShowShortcuts(false);
        return;
      }

      if (isEditingText || event.repeat) return;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z" && !event.shiftKey) {
        if (canUndo) {
          event.preventDefault();
          undoLastOperation();
        }
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return;

      switch (event.key.toLowerCase()) {
        case "?":
          event.preventDefault();
          setShowShortcuts(true);
          break;
        case "n":
          event.preventDefault();
          runShortcutAction("new-application", "applications");
          break;
        case "e":
          event.preventDefault();
          runShortcutAction("new-event", "calendar");
          break;
        case "/":
          event.preventDefault();
          runShortcutAction("search", "applications");
          break;
        case "1":
          event.preventDefault();
          setCurrentTab("applications");
          break;
        case "2":
          event.preventDefault();
          setCurrentTab("calendar");
          break;
        default:
          break;
      }
    }

    document.addEventListener("keydown", handleKeyboardShortcut);
    return () => document.removeEventListener("keydown", handleKeyboardShortcut);
  }, [canUndo, showShortcuts, showCommandPalette, undoLastOperation, runShortcutAction]);

  return (
    <div className="min-h-screen bg-canvas text-ink antialiased font-sans">
      <Header
        applications={jobApplications}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        canUndo={canUndo}
        onUndo={undoLastOperation}
        onShowShortcuts={() => setShowShortcuts(true)}
        showShortcuts={showShortcuts}
        onCloseShortcuts={() => setShowShortcuts(false)}
        onOpenCommandPalette={() => setShowCommandPalette(true)}
        onAddApplication={() => runShortcutAction("new-application", "applications")}
        onScheduleInterview={() => runShortcutAction("new-event", "calendar")}
      />

      <div className="max-w-[1600px] mx-auto px-4 pt-5 pb-8 sm:px-6 lg:px-8">
        {currentTab === "applications" && <Board
          jobApplications={jobApplications}
          setJobApplications={updateJobApplications}
          shortcutAction={shortcutAction}
          onShortcutHandled={clearShortcutAction}
        />}
        {currentTab === "calendar" && <Calendar
          jobApplications={jobApplications}
          setJobApplications={updateJobApplications}
          shortcutAction={shortcutAction}
          onShortcutHandled={clearShortcutAction}
        />}
      </div>

      {showCommandPalette && (
        <CommandPalette
          canUndo={canUndo}
          onClose={() => setShowCommandPalette(false)}
          onRunCommand={runPaletteCommand}
        />
      )}

      <ToastContainer />
    </div>
  )
}

export default Home
