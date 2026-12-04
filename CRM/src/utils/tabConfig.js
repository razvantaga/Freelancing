import Clients from "../components/tabs/Clients";
import Dashboard from "../components/tabs/Dashboard";
import Expenses from "../components/tabs/Expenses";
import History from "../components/tabs/History";
import Invoices from "../components/tabs/Invoices";
import Payments from "../components/tabs/Payments";
import Reports from "../components/tabs/Reports";
import Settings from "../components/tabs/Settings";
import { statusStyles } from "./sharedConstants";

export const tabConfig = {
    Dashboard: {
        path: "dashboard",
        component: Dashboard,
    },
    Invoices: {
        path: "invoices",
        component: Invoices,
        props: {
            subtitle: "Manage and track your client payments in one place.",
            statusStyles,
            name: "Create invoice",
        },
    },
    Clients: {
        path: "clients",
        component: Clients,
        props: {
            subtitle: "12 clients, 3 of them owe you money",
            name: "Add client",
        },
    },
    Reports: {
        path: "reports",
        component: Reports,
    },
    Expenses: {
        path: "expenses",
        component: Expenses,
        props: {
            subtitle: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, omnis.",
            name: "Add expense",
        },
    },
    Payments: {
        path: "payments",
        component: Payments,
        props: {
            subtitle: "Money received from your clients",
            name: "Record payment",
        },
    },
    History: {
        path: "history",
        component: History,
    },
    Settings: {
        path: "settings",
        component: Settings,
    },
};