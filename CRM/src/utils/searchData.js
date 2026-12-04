export function searchData(query, data) {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return [];

    const results = [];
    const clientsById = Object.fromEntries(data.clients.map((client) => [client.id, client]));
    const invoicesById = Object.fromEntries(data.invoices.map((invoice) => [invoice.id, invoice]));
    const matchesQuery = (...values) =>
        values
            .filter((value) => value !== null && value !== undefined)
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);

    // Search clients
    data.clients.forEach((client) => {
        if (matchesQuery(
            client.name,
            client.id,
            client.contact?.name,
            client.contact?.email,
        )) {
            results.push({
                id: client.id,
                type: "client",
                title: client.name,
                subtitle: `${client.contact?.name ?? "No contact"} · Client`,
                targetTab: "Clients",
                targetId: client.id,
            });
        }
    });

    // Search invoices
    data.invoices.forEach((invoice) => {
        const client = clientsById[invoice.clientId];
        const clientName = client?.name ?? "Unknown client";

        if (matchesQuery(
            invoice.id,
            invoice.number,
            clientName,
            client?.contact?.name,
            client?.contact?.email,
            invoice.status,
            invoice.issueDate,
            invoice.dueDate,
            invoice.amount,
            invoice.currency,
        )) {
            results.push({
                id: invoice.id,
                type: "invoice",
                title: invoice.number ?? invoice.id,
                subtitle: `${clientName} · Invoice · ${invoice.status}`,
                targetTab: "Invoices",
                targetId: invoice.id,
            });
        }
    });

    // Search payments
    data.payments.forEach((payment) => {
        const client = clientsById[payment.clientId];
        const invoice = invoicesById[payment.invoiceId];
        const clientName = client?.name ?? "Unknown client";

        if (matchesQuery(
            payment.id,
            payment.invoiceId,
            invoice?.number,
            clientName,
            client?.contact?.name,
            client?.contact?.email,
            payment.status,
            payment.method,
            payment.date,
            payment.amount,
            payment.currency,
        )) {
            results.push({
                id: payment.id,
                type: "payment",
                title: `Payment ${invoice?.number ?? payment.id}`,
                subtitle: `${clientName} · ${payment.currency} ${payment.amount} · ${payment.status}`,
                targetTab: "Payments",
                targetId: payment.id,
            });
        }
    });

    // Search expenses
    data.expenses.forEach((expense) => {
        if (matchesQuery(
            expense.id,
            expense.service,
            expense.description,
            expense.category,
            expense.receipt,
            expense.date,
            expense.amount,
            expense.currency,
        )) {
            results.push({
                id: expense.id,
                type: "expense",
                title: expense.service,
                subtitle: `${expense.category} · ${expense.date} · ${expense.currency} ${expense.amount}`,
                targetTab: "Expenses",
                targetId: expense.id,
            });
        }
    });

    return results;
}