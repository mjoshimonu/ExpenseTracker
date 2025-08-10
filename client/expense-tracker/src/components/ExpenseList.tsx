import { Typography, Table, TableBody, TableCell, TableHead, TableRow, IconButton } from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";

import DeleteIcon from "@mui/icons-material/Delete";

import type { Expense } from "../types";

import { formatCurrency } from "../utils/format";

type Props = {
    items: Expense[];
    onEdit: (e: Expense) => void;
    onDelete: (id: number) => void;
};

export default function ExpenseList({ items, onEdit, onDelete }: Props) {
    if (!items.length) {
        return <Typography>No expenses yet.</Typography>;
    }

    const locale = navigator.language; // e.g., "en-IN"
    const currency = "INR"; // or pull from app settings/user preference

    const total = items.reduce((sum, e) => sum + Number(e.amount), 0);

    const fmtAmount = (n: number | string) => Number(n).toFixed(2);
    const fmtDate = (iso: string) =>
        new Date(iso).toLocaleDateString(undefined, { year: "2-digit", month: "short", day: "2-digit" });

    return (
        <div>
            <Typography variant="h6" sx={{ mb: 1 }}>
                Total: {formatCurrency(total, currency, locale)}
            </Typography>


            <Table
                size="small"
                sx={{
                    "& thead th": { backgroundColor: "background.paper", fontWeight: 600 }
                }}
            >
                <TableHead>
                    <TableRow>
                        <TableCell>Date</TableCell>
                        <TableCell>Description</TableCell>
                        <TableCell>Category</TableCell>
                        <TableCell align="right">Amount</TableCell>
                        <TableCell align="right" />
                    </TableRow>
                </TableHead>
                <TableBody>
                    {items.map((e) => (
                        <TableRow key={e.id ?? `${e.description}-${e.date}`}>
                            <TableCell>{fmtDate(e.date)}</TableCell>
                            <TableCell>{e.description}</TableCell>
                            <TableCell>{e.category}</TableCell>
                            <TableCell align="right" sx={{ fontVariantNumeric: "tabular-nums" }}>
                                {formatCurrency(Number(e.amount), currency, locale)}
                            </TableCell>
                            <TableCell align="right">
                                <IconButton size="small" onClick={() => onEdit(e)} aria-label="Edit">
                                    <EditIcon fontSize="small" />
                                </IconButton>
                                {e.id != null && (
                                    <IconButton
                                        size="small"
                                        color="error"
                                        onClick={() => onDelete(e.id!)}
                                        aria-label="Delete"
                                    >
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}