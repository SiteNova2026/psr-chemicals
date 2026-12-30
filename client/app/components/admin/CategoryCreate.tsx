"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type CategoryRecord = {
    name: string;
    description: string;
    division: string;
    slug: string;
    products: number;
    updated: string;
    status: "Active";
};

export default function CategoryCreate() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [division, setDivision] = useState("Water Treatment Chemicals");
    const [slug, setSlug] = useState("");
    const [slugEdited, setSlugEdited] = useState(false);
    const [description, setDescription] = useState("");

    const changeName = (value: string) => {
        setName(value);
        if (!slugEdited) setSlug(value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
    };

    const createCategory = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const existing = JSON.parse(window.localStorage.getItem("psr-admin-categories") ?? "[]") as CategoryRecord[];
        const category: CategoryRecord = {
            name: name.trim(),
            description: description.trim(),
            division,
            slug: slug.trim(),
            products: 0,
            updated: new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()),
            status: "Active",
        };
        window.localStorage.setItem("psr-admin-categories", JSON.stringify([category, ...existing]));
        router.push("/admin/categories");
    };

    return <div className="admin-create-page category-create-page">
        <header className="admin-create-header">
            <div className="admin-create-title"><Link className="admin-secondary-button" href="/admin/categories"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 18-6-6 6-6M8 12h12" /></svg>Back to Categories</Link><strong>Add New Category</strong></div>
        </header>
        <main className="admin-category-main">
            <div className="admin-category-heading"><h1>Add Chemical Category</h1><p>Create a new product classification under PSR Chemicals' Industrial or Water Treatment divisions.</p></div>
            <form className="admin-category-form" onSubmit={createCategory}>
                <label>Category Name *<input required maxLength={150} value={name} onChange={(event) => changeName(event.target.value)} placeholder="e.g. Boiler & Cooling Tower Chemicals" /></label>
                <div className="category-form-row">
                    <label>Business Division *<select required value={division} onChange={(event) => setDivision(event.target.value)}><option>Water Treatment Chemicals</option><option>Industrial Chemicals</option></select></label>
                    <label>URL Slug<input required maxLength={180} pattern="[a-z0-9]+(-[a-z0-9]+)*" value={slug} onChange={(event) => { setSlugEdited(true); setSlug(event.target.value); }} placeholder="boiler-cooling-chemicals" /></label>
                </div>
                <label>Category Description<textarea rows={3} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe the chemical family and primary industrial usage..." /></label>
                <footer><Link className="admin-secondary-button" href="/admin/categories">Cancel</Link><button className="admin-primary-button" type="submit">Create category</button></footer>
            </form>
        </main>
    </div>;
}