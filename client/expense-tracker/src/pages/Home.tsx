import { useEffect, useMemo, useState } from "react";
import { Expense } from "../types";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import Filters from "../components/Filter";
import { getExpenses, createExpense, updateExpense, deleteExpense } from "../api/expense";
import { Container, Typography, Button, Card, CardContent, Box } from "@mui/material";
export default function Home() {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [editing, setEditing] = useState<Expense | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [filters, setFilters] = useState({ q: "", category: "" });
    const load = async () => {
        setLoading(true);
        try { setExpenses(await getExpenses()); }
        finally { setLoading(false); }
    };
    useEffect(() => { load(); }, []);
    const handleCreate = async (data: Omit<Expense, "id">) => {
        setSubmitting(true);
        try { await createExpense(data); await load(); }
        finally { setSubmitting(false); }
    };
    const handleUpdate = async (data: Omit<Expense, "id">) => {
        if (!editing?.id) return;
        setSubmitting(true);
        try { await updateExpense(editing.id, data); setEditing(null); await load(); }
        finally { setSubmitting(false); }
    };
    const handleDelete = async (id: number) => { await deleteExpense(id); await load(); };
    const filtered = useMemo(() => {
        const q = filters.q.toLowerCase();
        const cat = filters.category.toLowerCase();
        return expenses.filter(e =>
            (q ? e.description.toLowerCase().includes(q) : true) &&
            (cat ? e.category.toLowerCase().includes(cat) : true)
        );
    }, [expenses, filters]);
    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>Expense Tracker</Typography>

            <Card sx={{ mb: 3 }}>
                <CardContent>
                    {editing ? (
                        <>
                            <Typography variant="h6" gutterBottom>Edit expense</Typography>
                            <ExpenseForm initial={editing} onSubmit={handleUpdate} submitting={submitting} />
                            <Button onClick={() => setEditing(null)} sx={{ mt: 2 }}>Cancel</Button>
                        </>
                    ) : (
                        <>
                            <Typography variant="h6" gutterBottom>Add expense</Typography>
                            <ExpenseForm onSubmit={handleCreate} submitting={submitting} />
                        </>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardContent>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                        <Filters onChange={setFilters} />
                    </Box>
                    {loading ? (
                        <Typography>Loading...</Typography>
                    ) : (
                        <ExpenseList items={filtered} onEdit={setEditing} onDelete={handleDelete} />
                    )}
                </CardContent>
            </Card>
        </Container>);
}
