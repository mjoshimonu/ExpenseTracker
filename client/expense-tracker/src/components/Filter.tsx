import { TextField, Stack } from "@mui/material";

import { useEffect, useMemo, useState } from "react";

type Filters = { q: string; category: string };

type Props = {
    value?: Filters; // optional controlled value
    onChange: (f: Filters) => void;
    debounceMs?: number;
};

export default function Filters({ value, onChange, debounceMs = 250 }: Props) {
    const [q, setQ] = useState(value?.q ?? "");
    const [category, setCategory] = useState(value?.category ?? "");

    // Keep local state in sync if parent controls value
    useEffect(() => {
        if (value) {
            setQ(value.q ?? "");
            setCategory(value.category ?? "");
        }
    }, [value?.q, value?.category]); // eslint-disable-line react-hooks/exhaustive-deps

    // Debounce changes to avoid frequent parent updates
    const payload = useMemo(() => ({ q, category }), [q, category]);

    useEffect(() => {
        const t = setTimeout(() => onChange(payload), debounceMs);
        return () => clearTimeout(t);
    }, [payload, debounceMs, onChange]);

    return (
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ width: "100%" }}>
            <TextField
                label="Search description"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                fullWidth
                size="small"
            />
            <TextField
                label="Filter category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                fullWidth
                size="small"
            />
        </Stack>
    );
}