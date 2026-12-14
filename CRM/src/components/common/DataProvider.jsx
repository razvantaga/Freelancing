import { useEffect, useMemo, useState } from "react";
import DataContext from "../../contexts/DataContext";
import clientsData from "../../lib/clients.json";
import invoicesData from "../../lib/invoices.json";
import paymentsData from "../../lib/payments.json";
import expensesData from "../../lib/expenses.json";
import { getInvoiceBalance, getInvoiceStatus, getReceivedAmount } from "../../utils/calculation";

const storageKeys = {
    clients: "crm-clients",
    invoices: "crm-invoices",
    payments: "crm-payments",
    expenses: "crm-expenses",
};

// There is no backend yet, so localStorage acts as the database; the JSON files are the first-run seed.
// A missing or unreadable value falls back to the seed data.
function readRecords(key, seedRecords) {
    try {
        const savedRecords = JSON.parse(localStorage.getItem(key));
        return Array.isArray(savedRecords) ? savedRecords : seedRecords;
    } catch (error) {
        console.warn(`Saved data for "${key}" could not be read, using the demo data.`, error);
        return seedRecords;
    }
}

function saveRecords(key, records) {
    try {
        localStorage.setItem(key, JSON.stringify(records));
    } catch (error) {
        console.warn(`Data for "${key}" could not be saved.`, error);
    }
}

export default function DataProvider({ children }) {
    const [clients, setClients] = useState(() => readRecords(storageKeys.clients, clientsData));
    const [invoices, setInvoices] = useState(() => readRecords(storageKeys.invoices, invoicesData));
    const [payments, setPayments] = useState(() => readRecords(storageKeys.payments, paymentsData));
    const [expenses, setExpenses] = useState(() => readRecords(storageKeys.expenses, expensesData));

    useEffect(() => {
        saveRecords(storageKeys.clients, clients);
    }, [clients]);

    useEffect(() => {
        saveRecords(storageKeys.invoices, invoices);
    }, [invoices]);

    useEffect(() => {
        saveRecords(storageKeys.payments, payments);
    }, [payments]);

    useEffect(() => {
        saveRecords(storageKeys.expenses, expenses);
    }, [expenses]);

    // Every screen reads invoices with the status, paid amount and balance that follow from their payments;
    // the saved records keep their own status and none of these calculated fields
    const invoicesWithStatus = useMemo(
        () =>
            invoices.map((invoice) => ({
                ...invoice,
                status: getInvoiceStatus(invoice, payments),
                paidAmount: getReceivedAmount(invoice, payments),
                balance: getInvoiceBalance(invoice, payments),
            })),
        [invoices, payments],
    );

    const value = useMemo(
        () => ({
            clients,
            setClients,
            invoices: invoicesWithStatus,
            setInvoices,
            payments,
            setPayments,
            expenses,
            setExpenses,
        }),
        [clients, invoicesWithStatus, payments, expenses],
    );

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
