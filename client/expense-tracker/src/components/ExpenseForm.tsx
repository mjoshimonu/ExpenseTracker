import { useEffect } from "react";
import { useForm} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { expenseSchema } from "../validation";
import type { ExpenseForm as ExpenseFormValues } from "../validation";
import { TextField, Button, Stack } from "@mui/material";

type Props = {
    initial?: ExpenseFormValues;
    onSubmit: (data: ExpenseFormValues) => Promise<void> | void;
    submitting?: boolean;
};

export default function ExpenseForm({ initial, onSubmit, submitting }: Props) {
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors }
    } = useForm<ExpenseFormValues>({
        resolver: zodResolver(expenseSchema),
        defaultValues: initial ?? {
            description: "",
            amount: 0,
            date: new Date().toISOString().slice(0, 10),
            category: ""
        }
    });

    useEffect(() => {
        if (initial) {
            reset({
                description: initial.description ?? "",
                amount: Number(initial.amount ?? 0),
                date: (initial.date || new Date().toISOString().slice(0, 10)).slice(0, 10), // ensure yyyy-MM-dd for input[type=date]
                category: initial.category ?? ""
            });
        }
    }, [initial, reset]);

    const submit = async (data: ExpenseFormValues) => {
        await Promise.resolve(onSubmit(data));
        // If not editing, clear form after submit
        if (!initial) {
            reset({
                description: "",
                amount: 0,
                date: new Date().toISOString().slice(0, 10),
                category: ""
            });
        }
    };

                const hasDescription = !!watch("description");
                const hasCategory = !!watch("category");



    return (
        <form onSubmit={handleSubmit(submit)}>
            <Stack spacing={2} maxWidth={600}>
                <TextField
                    label="Description"
                    fullWidth
                    InputLabelProps={{ shrink: hasDescription }}
                    size="small"
                    {...register("description")}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                />

                <TextField
                    label="Amount"
                    type="number"
                    fullWidth
                    size="small"
                    inputProps={{ step: "0.01" }}
                    {...register("amount", { valueAsNumber: true })}
                    error={!!errors.amount}
                    helperText={errors.amount?.message}
                />

                <TextField
                    label="Date"
                    type="date"
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    {...register("date")}
                    error={!!errors.date}
                    helperText={errors.date?.message}
                />

                <TextField
                    label="Category"
                    fullWidth
                    InputLabelProps={{ shrink: hasCategory}}
                    size="small"
                    {...register("category")}
                    error={!!errors.category}
                    helperText={errors.category?.message}
                />

                <Button type="submit" variant="contained" size="medium" disabled={submitting}>
                    {submitting ? "Saving..." : "Save"}
                </Button>
            </Stack>
        </form>
    );
}