import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { getChangedFields, getInitials, getNextId, updateById } from "../../utils/helpers";
import TabTitle from "../common/TabTitle";
import Filter from "../UI/Filter";
import Pagination from "../UI/Pagination";
import Card from "../common/Card";
import ListToolbar from "../common/ListToolbar";
import useData from "../../hooks/useData";
import ClientRow from "../clients-page/ClientRow";
import ClientDetails from "../clients-page/ClientDetails";
import ClientModal from "../clients-page/ClientModal";
import useToast from "../../hooks/useToast";
import useActivityLog from "../../hooks/useActivityLog";
import ConfirmDialog from "../common/ConfirmDialog";
import { limits } from "../../utils/sharedConstants";
import { buildClientSummary } from "../../utils/clientStats";
import useListFilters from "../../hooks/useListFilters";

const initialFilters = { option: "all" };

const clientFilterMatchers = {
    owes: (client) => client.owesAmount > 0,
    "on-time": (client) => client.averageDelay !== null && client.averageDelay <= 0 && client.owesAmount === 0,
    quiet: (client) => client.quiet,
};

const matchesClient = (client, normalizedQuery, filters) => {
    const matchesOption = clientFilterMatchers[filters.option]?.(client) ?? true;
    return matchesOption && client.name.toLowerCase().includes(normalizedQuery);
};

export default function Clients({ activeTab, subtitle, name }) {
    const showToast = useToast();
    const { logActivity } = useActivityLog();
    const { clients: clientRecords, setClients: setClientRecords, invoices, payments } = useData();
    // The selected client comes from the URL: /clients/:itemId; without an id the first client is shown
    const { itemId } = useParams();
    const navigate = useNavigate();
    const selectedClientId = itemId ?? clientRecords[0]?.id;
    const setSelectedClientId = (clientId) => navigate(clientId ? `/clients/${clientId}` : "/clients");
    // Totals are recalculated from the current invoices and payments, so they follow every change
    const allClients = clientRecords.map((client) => buildClientSummary(client, invoices, payments));
    const { setSearchQuery, setFilter, currentPage, setCurrentPage, filteredItems, paginatedItems, totalPages } =
        useListFilters(allClients, { initialFilters, matchesItem: matchesClient });
    const selectedClient = allClients.find((client) => client.id === selectedClientId) ?? allClients[0];
    const [isClientModalOpen, setIsClientModalOpen] = useState(false);
    const [editingClientId, setEditingClientId] = useState(null);
    const [clientToDelete, setClientToDelete] = useState(null);
    const editingClient = allClients.find((client) => client.id === editingClientId);

    const openAddClientModal = () => {
        setEditingClientId(null);
        setIsClientModalOpen(true);
    };

    const openEditClientModal = (client) => {
        setEditingClientId(client.id);
        setIsClientModalOpen(true);
    };

    const deleteClient = (client) => {
        const remainingClients = clientRecords.filter((record) => record.id !== client.id);
        setClientRecords(remainingClients);
        setCurrentPage(1);
        if (selectedClientId === client.id) {
            setSelectedClientId(remainingClients[0]?.id ?? null);
        }
        showToast("Client deleted successfully.");
        logActivity({ action: "deleted", section: "Clients", item: client.name });
    };

    const saveClient = (values) => {
        const clientFields = {
            name: values.companyName,
            initials: getInitials(values.companyName),
            address: {
                street: values.street,
                city: values.city,
                county: values.county,
                postalCode: values.postalCode,
                country: values.country,
            },
            website: values.website,
            status: values.status,
            notes: values.notes,
        };
        const contactFields = {
            name: `${values.firstName} ${values.lastName}`,
            email: values.email,
            phone: values.phone,
        };

        if (editingClient) {
            setClientRecords((currentClients) =>
                updateById(currentClients, editingClient.id, {
                    ...clientFields,
                    contact: { ...editingClient.contact, ...contactFields },
                }),
            );
            setIsClientModalOpen(false);
            setEditingClientId(null);
            showToast("Client updated successfully.");
            logActivity({
                action: "updated",
                section: "Clients",
                item: clientFields.name,
                changes: getChangedFields(editingClient, { ...clientFields, contact: contactFields }),
            });
            return;
        }

        // A new client has no invoices or payments yet, so the summary holds empty totals
        // Only the client record is saved; its totals are calculated on render
        const client = {
            id: getNextId(clientRecords, "client", 3),
            ...clientFields,
            contact: { ...contactFields, role: "" },
            createdAt: new Date().toISOString().slice(0, 10),
            avatar: "from-orange-500 to-orange-800",
        };

        setClientRecords((currentClients) => [...currentClients, client]);
        setSelectedClientId(client.id);
        setFilter("option", "all");
        setIsClientModalOpen(false);
        setEditingClientId(null);
        showToast("Client added successfully.");
        logActivity({ action: "created", section: "Clients", item: client.name });
    };

    const setOption = (value) => setFilter("option", value);

    return (
        <>
            <TabTitle activeTab={activeTab} subtitle={subtitle} name={name} onClick={openAddClientModal} />

            <ListToolbar
                searchName="client"
                setSearchQuery={setSearchQuery}
                filtersLabel="Filter clients"
                className="mt-7 mb-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs"
            >
                <Filter name="All" value="all" onSelect={setOption} />
                <Filter name="Owe you" value="owes" onSelect={setOption} />
                <Filter name="Pay on time" value="on-time" onSelect={setOption} />
                <Filter name="Gone quiet" value="quiet" onSelect={setOption} />
            </ListToolbar>

            <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_21rem]">
                <Card className="min-w-0 overflow-hidden" aria-label="Client list">
                    <div className="@container">
                        <div>
                            <div className="hidden grid-cols-[minmax(13rem,1.5fr)_5rem_5.5rem_minmax(8rem,1fr)_8rem] gap-3 bg-zinc-50 @3xl:grid dark:bg-zinc-800/40 px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                                <span>Client</span>
                                <span>Billed</span>
                                <span>Owes you</span>
                                <span>How they pay</span>
                                <span className="text-right">Actions</span>
                            </div>
                            {paginatedItems.length > 0 ? (
                                paginatedItems.map((client) => (
                                    <ClientRow
                                        key={client.id}
                                        client={client}
                                        isSelected={client.id === selectedClient?.id}
                                        onSelect={setSelectedClientId}
                                        onEdit={openEditClientModal}
                                        onDelete={setClientToDelete}
                                    />
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center px-5 py-12 text-center border-t border-zinc-100 dark:border-zinc-800">
                                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                        No results found
                                    </p>
                                    <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                                        Try adjusting your search or filters.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                    <Pagination
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        totalPages={totalPages}
                        totalItems={filteredItems.length}
                        pageSize={limits}
                    />
                </Card>

                {selectedClientId && <ClientDetails selectedClient={selectedClient} />}
            </div>

            {/* An unknown or deleted client id in the URL goes back to the list */}
            {itemId && !clientRecords.some((client) => client.id === itemId) && <Navigate to="/clients" replace />}

            {isClientModalOpen && (
                <ClientModal
                    client={editingClient}
                    onClose={() => setIsClientModalOpen(false)}
                    onSaveClient={saveClient}
                />
            )}

            {clientToDelete && (
                <ConfirmDialog
                    title="Delete client?"
                    description={`Are you sure you want to delete ${clientToDelete.name}? This action cannot be undone.`}
                    confirmLabel="Delete client"
                    onCancel={() => setClientToDelete(null)}
                    onConfirm={() => {
                        deleteClient(clientToDelete);
                        setClientToDelete(null);
                    }}
                />
            )}
        </>
    );
}
