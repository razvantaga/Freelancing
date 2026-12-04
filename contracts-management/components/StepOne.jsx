import contracte from "@/lib/contracts.json";
import { useState } from "react";

export default function StepOne({ setNextStep, formData, setFormData, mode }) {
  const [errors, setErrors] = useState({});

  const contractsTypes = [
    {
      key: "pcsolution",
      label: "PC Solution",
    },
    {
      key: "service",
      label: "Service",
    },
    {
      key: "maintenance",
      label: "Maintenance",
    },
    {
      key: "consulting",
      label: "Consulting",
    },
  ];

  const validateField = (name, value) => {
    switch (name) {
      case "cui": {
        const val = String(value || "").trim();

        if (!val) {
          return "CUI-ul este obligatoriu.";
        }

        if (!/^(RO)?[1-9]\d{1,9}$/i.test(val)) {
          return "CUI-ul este invalid.";
        }

        return "";
      }

      case "contractType":
        if (!value) {
          return "Selectați cel puțin un tip de contract.";
        }

        return "";

      default:
        return "";
    }
  };

  const handleNextStep = () => {
    // if (mode === "view") {
    //   setNextStep(2);
    //   return;
    // }

    const newErrors = {};

    const cuiError = validateField("cui", formData.cui);
    const contractTypeError = validateField("contractType", formData.type);

    if (cuiError) {
      newErrors.cui = cuiError;
    }

    if (contractTypeError) {
      newErrors.contractType = contractTypeError;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setNextStep(2);
    }
  };

  return (
    <section className="mx-auto max-w-4xl rounded-2xl bg-white p-6 md:p-10">
      <h2 className="mb-8 text-3xl font-bold text-slate-900">
        Tip contract
      </h2>
      {/* CUI */}
      <div className="mb-8">
        <label
          htmlFor="cui"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          CUI
        </label>

        <input
          type="text"
          id="cui"
          name="cui"
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100 disabled:text-slate-600"
          value={formData.cui || ""}
          disabled={mode === "view"}
          onChange={(e) => {
            const value = e.target.value;

            setFormData((prev) => ({
              ...prev,
              cui: value,
            }));

            setErrors((prev) => ({
              ...prev,
              cui: validateField("cui", value),
            }));
          }}
        />
        {errors.cui && (
          <p className="mt-1 text-sm text-red-600">{errors.cui}</p>
        )}
      </div>
      {/* Contract Type */}
      <p className="mb-4 text-base font-bold text-slate-900">
        Tip contract
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {contractsTypes.map((item) => {
          const isSelected = formData.type === item.key;

          return (
            <label
              key={item.key}
              htmlFor={item.key}
              className={`flex cursor-pointer items-center gap-3 rounded-3xl border p-4 transition ${
                isSelected
                  ? "border-violet-500 bg-violet-50"
                  : "border-slate-200 bg-slate-50 hover:border-violet-300 hover:bg-slate-100"
              } ${mode === "view" ? "cursor-default" : ""}`}
            >
              <input
                type="radio"
                id={item.key}
                value={item.key}
                name="contractType"
                disabled={mode === "view"}
                checked={isSelected}
                onChange={() => {
                  setFormData((prev) => ({
                    ...prev,
                    type: item.key,
                  }));

                  setErrors((prev) => ({
                    ...prev,
                    contractType: "",
                  }));
                }}
              />

              <span className="font-medium text-slate-900">{item.label}</span>
            </label>
          );
        })}
        {errors.contractType && (
          <p className="mt-1 text-sm text-red-600">{errors.contractType}</p>
        )}
      </div>
      {/* Submit */}
      <div className="mt-10 flex justify-end">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-violet-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          onClick={handleNextStep}
        >
          Pasul următor
        </button>
      </div>
    </section>
  );
}
