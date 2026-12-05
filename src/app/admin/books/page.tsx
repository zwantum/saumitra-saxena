import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminBooksPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("books").select("*").order("sort_order");

  return (
    <SimpleCrudClient
      title="Books"
      subtitle="Manage books, covers, ISBNs, and featured status."
      table="books"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "title", label: "Title" },
        { key: "category", label: "Category" },
        { key: "publication_year", label: "Year" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "title_hi", label: "Hindi Title", type: "text" },
        { name: "slug", label: "Slug", type: "text", required: true, autoSlugFrom: "title" },
        { name: "category", label: "Category", type: "text" },
        { name: "publisher", label: "Publisher", type: "text" },
        { name: "publication_year", label: "Publication Year", type: "text" },
        { name: "isbn", label: "ISBN", type: "text" },
        { name: "pages", label: "Pages", type: "number" },
        { name: "price_inr", label: "Price (INR)", type: "number" },
        { name: "cover_image", label: "Cover Image URL", type: "text" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "description_hi", label: "Hindi Description", type: "textarea" },
        { name: "featured", label: "Featured Book", type: "checkbox" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { value: "published", label: "Published" },
            { value: "draft", label: "Draft" },
            { value: "archived", label: "Archived" },
          ],
        },
      ]}
    />
  );
}
