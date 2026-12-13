import { useEffect, useState } from "react";
import { translator } from "./i18n";

async function api(path, token, body) {
    const res = await fetch(`/api${path}`, {
        method: body ? "POST" : "GET",
        headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
        body: body && JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || "server"), { status: res.status });
    return data;
}

// field: [name, label, options or input type]
function Form({ t, title, fields, onSubmit, button = "save" }) {
    const [message, setMessage] = useState("");
    const [busy, setBusy] = useState(false);
    async function submit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        setBusy(true);
        try {
            await onSubmit(Object.fromEntries(new FormData(form)));
            form.reset();
            setMessage("saved");
        } catch (err) {
            setMessage(err.message);
        }
        setBusy(false);
    }
    return (
        <form onSubmit={submit} className="max-w-md space-y-3">
            <h2 className="text-xl font-bold">{t(title)}</h2>
            {fields.map(([name, label, kind = "text"]) => (
                <label key={name} className="block">{t(label)}
                    {Array.isArray(kind) ? (
                        <select name={name} required defaultValue="">
                            <option value="" disabled></option>
                            {kind.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </select>
                    ) : <input name={name} type={kind} required min={kind === "number" ? 1 : undefined} />}
                </label>
            ))}
            <button disabled={busy}>{t(button)}</button>
            <p role="status">{message && t(message)}</p>
        </form>
    );
}

function Table({ t, columns, rows }) {
    if (!rows.length) return <p>{t("empty")}</p>;
    return (
        <div className="overflow-x-auto">
            <table className="w-full bg-white">
                <thead><tr>{columns.map((c) => <th key={c}>{t(c)}</th>)}</tr></thead>
                <tbody>{rows.map((r, i) => <tr key={i}>{columns.map((c) => <td key={c}>{r[c]}</td>)}</tr>)}</tbody>
            </table>
        </div>
    );
}

export default function App() {
    const [lang, setLang] = useState(localStorage.getItem("lang") || "en");
    const [session, setSession] = useState(null); // token stays in memory only
    const [data, setData] = useState(null);
    const [page, setPage] = useState("inventory");
    const [error, setError] = useState("");
    const t = translator(lang);
    const role = session?.user.role;

    useEffect(() => { localStorage.setItem("lang", lang); document.documentElement.lang = lang; }, [lang]);

    async function load() {
        try {
            setData(await api("/data", session.token));
            setError("");
        } catch (err) {
            if (err.status === 401) setSession(null);
            else setError(err.message);
        }
    }
    useEffect(() => { if (session && role !== "STAFF") load(); }, [session]);

    const send = async (name, values) => { await api(`/${name}`, session.token, values); await load(); };
    const language = (
        <button type="button" onClick={() => setLang(lang === "en" ? "si" : "en")}>{lang === "en" ? "සිංහල" : "English"}</button>
    );

    if (!session) return (
        <main className="mx-auto max-w-md space-y-4 p-6">
            <div className="flex justify-between"><h1 className="text-3xl font-bold text-teal-800">Inventra</h1>{language}</div>
            <Form t={t} title="signIn" button="signIn" fields={[["email", "email", "email"], ["password", "password", "password"]]}
                onSubmit={async (v) => { setData(null); setPage("inventory"); setSession(await api("/login", null, v)); }} />
        </main>
    );

    const roles = ["ADMIN", "PRINCIPAL", "LOCATION_MANAGER", "STAFF"].map((id) => ({ id, name: t(id) }));
    const forms = data && {
        receipts: [["item_id", "item", data.items], ["to_location_id", "to", data.myLocations], ["quantity", "quantity", "number"]],
        transfers: [["item_id", "item", data.items], ["from_location_id", "from", data.myLocations],
            ["to_location_id", "to", data.locations], ["quantity", "quantity", "number"]],
        buildings: [["name", "name"]],
        locations: [["building_id", "building", data.buildings], ["name", "name"], ["type", "type"]],
        items: [["name", "name"], ["category", "category"], ["unit", "unit"]],
        users: [["name", "name"], ["email", "email", "email"], ["password", "password", "password"], ["role", "role", roles]],
        assignments: [["user_id", "user", data.managers], ["location_id", "location", data.locations]],
    };
    const pages = ["inventory", ...(role === "ADMIN" ? Object.keys(forms || {})
        : role === "LOCATION_MANAGER" ? ["receipts", "transfers"] : [])];

    // Building and school totals are derived from location rows, never stored.
    const totals = {};
    for (const r of data?.inventory || []) {
        for (const building of [r.building, "—"]) {
            const key = `${building}|${r.item}`;
            totals[key] ??= { building, item: r.item, unit: r.unit, quantity: 0 };
            totals[key].quantity += r.quantity;
        }
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6 p-4">
            <header className="flex flex-wrap items-center gap-3 border-b-4 border-teal-800 pb-3">
                <h1 className="mr-auto text-2xl font-bold text-teal-800">Inventra</h1>
                <span>{session.user.name}, {t(role)}</span>{language}
                <button onClick={() => setSession(null)}>{t("signOut")}</button>
            </header>
            <nav className="flex flex-wrap gap-2">
                {pages.map((p) => (
                    <button key={p} onClick={() => setPage(p)} aria-current={p === page}
                        className={p === page ? "" : "!bg-slate-200 !text-slate-900"}>{t(p)}</button>
                ))}
            </nav>
            {error && <p role="alert">{t(error)}</p>}
            {role === "STAFF" && <p>{t("forbidden")}</p>}
            {data && page === "inventory" && (
                <main className="space-y-6">
                    <Table t={t} columns={["building", "location", "item", "quantity", "unit"]} rows={data.inventory} />
                    <h2 className="text-xl font-bold">{t("totals")}</h2>
                    <Table t={t} columns={["building", "item", "quantity", "unit"]} rows={Object.values(totals)} />
                </main>
            )}
            {data && page !== "inventory" && <Form key={page} t={t} title={page} fields={forms[page]} onSubmit={(v) => send(page, v)} />}
        </div>
    );
}
