import { useContext } from "react";
import DataContext from "../contexts/DataContext";

// Returns { clients, invoices, payments, expenses } and their setters; every change is saved to localStorage
export default function useData() {
    const data = useContext(DataContext);

    if (!data) {
        throw new Error("useData must be used within a DataProvider");
    }

    return data;
}
