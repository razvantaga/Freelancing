import { FiCheck } from "react-icons/fi";

export default function WizardFormHeader({ currStep }) {
  const steps = [
    { label: "Selecție contract", step: 1 },
    { label: "Date contract", step: 2 },
    { label: "Documente anexe", step: 3 },
  ];

  return (
    <div className="mx-auto mb-8 max-w-4xl rounded-full bg-white p-2">
      <ol className="grid grid-cols-3 gap-2">
        {steps.map((item) => {
          const state =
            item.step < currStep
              ? "completed"
              : item.step === currStep
                ? "current"
                : "upcoming";

          return (
            <li
              key={item.step}
              aria-current={state === "current" ? "step" : undefined}
              className={`flex items-center justify-center gap-3 rounded-full px-3 py-2.5 sm:justify-start ${
                state === "current" ? "bg-slate-900 text-white" : ""
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  state === "completed"
                    ? "bg-highlight text-slate-900"
                    : state === "current"
                      ? "bg-white text-slate-900"
                      : "bg-slate-100 text-slate-500"
                }`}
              >
                {state === "completed" ? <FiCheck size={16} /> : item.step}
              </span>

              <span className="hidden min-w-0 sm:block">
                <span
                  className={`block truncate text-sm font-bold ${
                    state === "upcoming" ? "text-slate-500" : ""
                  }`}
                >
                  {item.label}
                </span>

                <span
                  className={`block truncate text-xs ${
                    state === "current" ? "text-white/70" : "text-slate-500"
                  }`}
                >
                  {state === "current"
                    ? "Completează detaliile contractului"
                    : state === "completed"
                      ? "Finalizat"
                      : "În așteptare"}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
