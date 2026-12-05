"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteRecord,
  upsertGenericRecord,
  toggleApproval,
} from "@/features/admin/actions";
import { slugify } from "@/lib/utils";

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "checkbox" | "number";
  options?: { value: string; label: string }[];
  required?: boolean;
  autoSlugFrom?: string;
}

interface SimpleCrudClientProps {
  title: string;
  subtitle: string;
  table: string;
  fields: FieldDef[];
  rows: Record<string, unknown>[];
  columns: { key: string; label: string }[];
  moderationMode?: "visitors_book" | "comments";
  allowCreate?: boolean;
  csvExport?: boolean;
}

export function SimpleCrudClient({
  title,
  subtitle,
  table,
  fields,
  rows,
  columns,
  moderationMode,
  allowCreate = true,
  csvExport = false,
}: SimpleCrudClientProps) {
  const router = useRouter();
  const [editingRow, setEditingRow] = useState<Record<string, unknown> | null>(
    null
  );
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const openNew = () => {
    const initial: Record<string, unknown> = {};
    fields.forEach((f) => {
      if (f.type === "checkbox") initial[f.name] = false;
      else if (f.type === "select" && f.options?.[0])
        initial[f.name] = f.options[0].value;
      else initial[f.name] = "";
    });
    setEditingRow(null);
    setFormState(initial);
    setShowForm(true);
    setMessage("");
  };

  const openEdit = (row: Record<string, unknown>) => {
    setEditingRow(row);
    setFormState({ ...row });
    setShowForm(true);
    setMessage("");
  };

  const handleChange = (field: FieldDef, value: unknown) => {
    setFormState((prev) => {
      const next = { ...prev, [field.name]: value };
      fields.forEach((other) => {
        if (other.autoSlugFrom === field.name && !editingRow) {
          next[other.name] = slugify(String(value || ""));
        }
      });
      return next;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const payload: Record<string, unknown> = {};
      fields.forEach((f) => {
        const val = formState[f.name];
        if (f.type === "number") {
          payload[f.name] = val === "" || val === null ? null : Number(val);
        } else {
          payload[f.name] = val;
        }
      });

      await upsertGenericRecord(
        table,
        payload,
        editingRow ? String(editingRow.id) : undefined
      );
      setShowForm(false);
      setMessage("Saved successfully.");
      router.refresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Error saving record.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this item permanently?")) return;
    await deleteRecord(table, id);
    router.refresh();
  };

  const handleExportCsv = () => {
    if (rows.length === 0) return;
    const keys = columns.map((c) => c.key);
    const csv = [
      keys.join(","),
      ...rows.map((r) =>
        keys
          .map((k) => `"${String(r[k] ?? "").replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${table}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium">{title}</h1>
          <p className="text-sm text-[#777777]">{subtitle}</p>
        </div>

        <div className="flex gap-2.5">
          {csvExport && rows.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2 border border-[#E8E5DF] bg-white text-sm rounded-sm hover:border-[#14666B]"
            >
              Export CSV
            </button>
          )}
          {allowCreate && !showForm && (
            <button
              type="button"
              onClick={openNew}
              className="px-4 py-2 bg-[#14666B] text-white text-sm font-medium rounded-sm hover:bg-[#0E4B4F]"
            >
              + Add New
            </button>
          )}
        </div>
      </div>

      {message && (
        <div className="p-3 bg-[#14666B]/10 border border-[#14666B]/20 text-[#14666B] text-sm rounded-sm">
          {message}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#E8E5DF] rounded-sm p-6 space-y-4 max-w-3xl"
        >
          <h2 className="font-display text-2xl font-medium">
            {editingRow ? `Edit ${title}` : `New ${title}`}
          </h2>

          {fields.map((f) => (
            <div key={f.name}>
              {f.type === "checkbox" ? (
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={Boolean(formState[f.name])}
                    onChange={(e) => handleChange(f, e.target.checked)}
                  />
                  <span>{f.label}</span>
                </label>
              ) : (
                <>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1">
                    {f.label} {f.required ? "*" : ""}
                  </label>
                  {f.type === "textarea" ? (
                    <textarea
                      rows={5}
                      required={f.required}
                      value={String(formState[f.name] ?? "")}
                      onChange={(e) => handleChange(f, e.target.value)}
                      className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm focus:outline-none focus:border-[#14666B]"
                    />
                  ) : f.type === "select" ? (
                    <select
                      value={String(formState[f.name] ?? "")}
                      onChange={(e) => handleChange(f, e.target.value)}
                      className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm bg-white"
                    >
                      {f.options?.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={f.type}
                      required={f.required}
                      value={String(formState[f.name] ?? "")}
                      onChange={(e) => handleChange(f, e.target.value)}
                      className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm focus:outline-none focus:border-[#14666B]"
                    />
                  )}
                </>
              )}
            </div>
          ))}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 bg-[#14666B] text-white text-sm font-medium rounded-sm hover:bg-[#0E4B4F] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2 border border-[#E8E5DF] text-sm rounded-sm hover:border-[#C2643F]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#E8E5DF] rounded-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FAF9F6] border-b border-[#E8E5DF] text-xs uppercase tracking-wider text-[#777777]">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="py-3 px-4">
                  {c.label}
                </th>
              ))}
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E5DF]">
            {rows.map((row) => {
              const id = String(row.id);
              return (
                <tr key={id} className="hover:bg-[#FAF9F6]/60">
                  {columns.map((c) => (
                    <td key={c.key} className="py-3 px-4 max-w-xs truncate">
                      {typeof row[c.key] === "boolean"
                        ? row[c.key]
                          ? "Yes"
                          : "No"
                        : String(row[c.key] ?? "—")}
                    </td>
                  ))}
                  <td className="py-3 px-4 text-right space-x-3 whitespace-nowrap">
                    {moderationMode && (
                      <button
                        type="button"
                        onClick={async () => {
                          await toggleApproval(
                            moderationMode,
                            id,
                            !Boolean(row.approved)
                          );
                          router.refresh();
                        }}
                        className="text-[#14666B] hover:underline"
                      >
                        {row.approved ? "Unapprove" : "Approve"}
                      </button>
                    )}
                    {allowCreate && (
                      <button
                        type="button"
                        onClick={() => openEdit(row)}
                        className="text-[#14666B] hover:underline"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(id)}
                      className="text-[#C2643F] hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="py-8 text-center text-[#777777]"
                >
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
