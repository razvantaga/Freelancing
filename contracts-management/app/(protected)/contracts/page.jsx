"use client";

import ActionDesktop from "@/components/ActionDesktop";
import ActionMobile from "@/components/ActionMobile";
import Aside from "@/components/Aside";
import Contract from "@/components/Contract";
import Pagination from "@/components/Pagination";
import contracte from "../../../lib/contracts.json";
import { supabase } from "@/lib/supabase/client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiFileText } from "react-icons/fi";

export default function ContractListPage() {
  const [loading, setLoading] = useState(true);
  const [contracts, setContracts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [limits, setLimits] = useState(5);
  const [findItem, setFindItem] = useState("");
  const [sortType, setSortType] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const handleFilterChange = (key, value, checked) => {
    const params = new URLSearchParams(searchParams.toString());
    const currentValues = params.getAll(key);

    // Dacă opțiunea este bifată, o adaugă în URL.
    if (checked) {
      params.append(key, value);
    } else {
      // Dacă este debifată, o elimină.
      const remainingValues = currentValues.filter((item) => item !== value);
      params.delete(key);
      remainingValues.forEach((item) => params.append(key, item));
    }

    // Actualizează URL-ul fără refresh și fără scroll.
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  useEffect(() => {
    const getContracts = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("contracts")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.error("Eroare la încărcarea contractelor:", error);
        setLoading(false);
        return;
      }

      setContracts(data || []);
      setLoading(false);
    };

    getContracts();
  }, []);

  const handleContractDeleted = (id) => {
    setContracts((prev) => prev.filter((contract) => contract.id !== id));
  };

  const handleContractStatusChanged = (id, status) => {
    setContracts((prev) =>
      prev.map((contract) =>
        contract.id === id ? { ...contract, status } : contract,
      ),
    );
  };

  const handleSearch = (value) => {
    setFindItem(value);
  };

  // REPARAT: Un singur useMemo pentru procesarea completă a datelor brute
  const sortedContracts = useMemo(() => {
    const selectedStatuses = searchParams.getAll("status");
    const selectedTypes = searchParams.getAll("type");

    // 1. Filtrare
    let list = contracts.filter((contract) => {
      const searchMatch = (contract.company_name || "")
        .toLowerCase()
        .includes(findItem.toLowerCase());

      const statusMatch =
        selectedStatuses.length === 0 ||
        selectedStatuses.includes(contract.status);

      const typeMatch =
        selectedTypes.length === 0 || selectedTypes.includes(contract.type);

      return searchMatch && statusMatch && typeMatch;
    });

    // 2. Sortare
    switch (sortType) {
      case "series":
        return [...list].sort((a, b) =>
          (a.series || "").localeCompare(b.series || ""),
        );

      case "cui":
        return [...list].sort((a, b) => {
          const cuiA = Number(String(a.cui || "").replace(/\D/g, ""));
          const cuiB = Number(String(b.cui || "").replace(/\D/g, ""));
          return cuiA - cuiB;
        });

      case "companyName":
        return [...list].sort((a, b) =>
          (a.company_name || "").localeCompare(b.company_name || "", "ro", {
            sensitivity: "base",
          }),
        );

      default:
        return list;
    }
  }, [contracts, findItem, sortType, searchParams]);

  // Calcule pentru paginare bazate pe datele finale procesate
  const totalPages = Math.ceil(sortedContracts.length / limits);
  const startIndex = (currentPage - 1) * limits;
  const endIndex = startIndex + limits;
  const paginatedData = sortedContracts.slice(startIndex, endIndex);

  const stats = useMemo(() => {
    const totalContracts = contracte.length;
    const signedContracts = contracte.filter(
      (contract) => contract.status?.key === "signed",
    ).length;
    const totalAmount = contracte.reduce(
      (sum, contract) => sum + (Number(contract.amount) || 0),
      0,
    );

    return {
      totalContracts,
      signedContracts,
      totalAmount,
    };
  }, []);

  const formattedTotalAmount = `$${stats.totalAmount.toLocaleString()}`;

  // REPARAT: Resetăm pagina la 1 și când se caută, dar și când se schimbă sortarea sau limita pe pagină
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(1);
  }, [findItem, sortType, limits]);

  return (
    <>

      <main id="contracts" className="min-h-screen bg-slate-100 pt-12 pb-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
                Contracts
              </p>
              <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
                Contractele mele
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-7 text-slate-600">
                Gestionați toate contractele, filtrați rapid pe status și
                urmăriți valoarea totală a portofoliului.
              </p>
            </div>

            {!loading && (
              <span className="inline-flex w-fit items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-900">
                {sortedContracts.length} contracte
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr]">
            <Aside
              contracts={contracts}
              handleFilterChange={handleFilterChange}
            />

            <div>
              <div className="space-y-6">
                <ActionMobile handleSearch={handleSearch} />
                <ActionDesktop
                  handleSearch={handleSearch}
                  setLimits={setLimits}
                  setSortType={setSortType}
                />

                <div className="overflow-hidden rounded-2xl bg-white">
                  <div className="hidden border-b border-slate-200 px-6 py-4 md:block">
                    <div className="grid grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_140px] gap-4 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                      <p>Companie</p>
                      <p>Tip contract</p>
                      <p>Valoare</p>
                      <p>Status</p>
                      <p className="text-right">Actiune</p>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200">
                    {loading ? (
                      <div className="flex min-h-[300px] items-center justify-center">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
                      </div>
                    ) : paginatedData.length > 0 ? (
                      paginatedData.map((contract) => (
                        <Contract
                          key={contract.id}
                          contract={contract}
                          onDeleted={handleContractDeleted}
                          onStatusChanged={handleContractStatusChanged}
                        />
                      ))
                    ) : (
                      <div className="flex flex-col items-center px-6 py-16 text-center">
                        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-900">
                          <FiFileText size={24} aria-hidden="true" />
                        </span>
                        <p className="max-w-sm text-base text-slate-600">
                          Nu s-au găsit contracte care să corespundă criteriilor
                          specificate.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
          />
        )}
      </main>
    </>
  );
}
