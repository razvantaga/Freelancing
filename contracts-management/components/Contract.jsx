"use client";

import Link from "next/link";
import {
  deleteContract,
  updateContractStatus,
} from "@/app/(protected)/contracts/actions";
import { FiTrash2, FiEdit2, FiEye } from "react-icons/fi";
import { toast } from "sonner";
import ConfirmModal from "@/components/ConfirmModal";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import { can } from "@/lib/permissions";

const statusOptions = [
  { key: "pending", label: "În așteptare" },
  { key: "active", label: "Semnat" },
  { key: "rejected", label: "Respins" },
];

export default function Contract({ contract, onDeleted, onStatusChanged }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [role, setRole] = useState(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const { data } = await supabase.auth.getUser();
        const user = data?.user;

        console.log("Contract: fetched user:", user);

        if (!user) {
          console.warn("Contract: no authenticated user found");
          return;
        }

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();

        console.log(
          "Contract: fetched profile:",
          profile,
          "error:",
          profileError,
        );

        if (!mounted) return;
        setRole(profile?.role ?? null);
      } catch (err) {
        console.error("Contract: error fetching role:", err);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const handleDelete = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const result = await deleteContract(contract.id, user?.id ?? null);

      setShowDeleteModal(false);

      if (result.success) {
        toast.success("Contract șters cu succes!");
        onDeleted?.(contract.id);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("A apărut o eroare la ștergerea contractului");
    }
  };

  const handleStatusChange = async (status) => {
    if (status === contract.status) return;

    setIsUpdatingStatus(true);

    try {
      const result = await updateContractStatus(contract.id, status);

      if (result.success) {
        toast.success("Status actualizat!");
        onStatusChanged?.(contract.id, status);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("A apărut o eroare la schimbarea statusului");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const statusStyle =
    contract.status === "active"
      ? "bg-emerald-50 text-emerald-700"
      : contract.status === "pending"
        ? "bg-amber-50 text-amber-700"
        : contract.status === "rejected"
          ? "bg-red-50 text-red-700"
          : "bg-slate-100 text-slate-700";

  const statusLabel =
    statusOptions.find((option) => option.key === contract.status)?.label ||
    contract.status ||
    "-";

  const amount = Number(contract.amount);
  const formattedAmount =
    contract.amount !== null &&
    contract.amount !== undefined &&
    Number.isFinite(amount)
      ? new Intl.NumberFormat("ro-RO", {
          style: "currency",
          currency: "RON",
        }).format(amount)
      : "-";

  const actionClassName =
    "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white";

  return (
    <>
      <div className="px-6 py-5 transition hover:bg-slate-50">
        <div className="grid grid-cols-2 items-center gap-4 md:grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_140px]">
          {/* Companie */}
          <div className="col-span-2 min-w-0 md:col-span-1">
            <p className="truncate text-base font-bold text-slate-900">
              {contract.company_name || "Fără companie"}
            </p>

            {contract.cui && (
              <p className="mt-1 text-sm text-slate-500">CUI: {contract.cui}</p>
            )}
          </div>

          {/* Tip contract */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 md:hidden">
              Tip contract
            </p>
            <p className="text-sm font-medium capitalize text-slate-700">
              {contract.type || "-"}
            </p>
          </div>

          {/* Valoare */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 md:hidden">
              Valoare
            </p>
            <p className="text-sm font-bold text-slate-900">
              {formattedAmount}
            </p>
          </div>

          {/* Status */}
          <div>
            {can(role, "status") ? (
              <select
                aria-label="Status contract"
                value={contract.status}
                disabled={isUpdatingStatus}
                onChange={(e) => handleStatusChange(e.target.value)}
                className={`cursor-pointer rounded-full border-0 px-3 py-1.5 text-xs font-bold outline-none focus:ring-2 focus:ring-slate-900 disabled:cursor-wait disabled:opacity-60 ${statusStyle}`}
              >
                {statusOptions.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle}`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-current"
                  aria-hidden="true"
                />
                {statusLabel}
              </span>
            )}
          </div>

          {/* Acțiuni */}
          <div className="flex justify-end gap-2">
            {/* Vizualizare */}
            {can(role, "view") && (
              <Link
                href={`/contracts/${contract.id}`}
                title="Vizualizare"
                aria-label="Vizualizare"
                className={actionClassName}
              >
                <FiEye size={16} />
              </Link>
            )}

            {/* Modificare */}
            {can(role, "edit") && (
              <Link
                href={`/contracts/${contract.id}/edit`}
                title="Modifică"
                aria-label="Modifică"
                className={actionClassName}
              >
                <FiEdit2 size={16} />
              </Link>
            )}

            {/* Ștergere */}
            {can(role, "delete") && (
              <button
                type="button"
                title="Șterge"
                aria-label="Șterge"
                onClick={() => setShowDeleteModal(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
              >
                <FiTrash2 size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal
        open={showDeleteModal}
        title="Ștergere contract"
        message={`Ești sigur că dorești să ștergi contractul ${
          contract.company_name || ""
        }?`}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
      />
    </>
  );
}
