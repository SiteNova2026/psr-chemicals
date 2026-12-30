"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

type Section = "dashboard" | "products" | "categories" | "enquiries" | "settings";
type ProductStatus = "Published" | "Unpublished" | "Draft";
type Product = { name: string; detail: string; cas: string; category: string; division: string; status: ProductStatus; createdAt?: string;[key: string]: unknown };
type Category = { name: string; description: string; division: string; products: number; updated: string; status: "Active" | "Inactive"; slug?: string };
type EnquiryStatus = "New" | "In Review" | "Quoted" | "Closed";
type Enquiry = { company: string; contact: string; location: string; chemical: string; volume: string; received: string; status: EnquiryStatus; email: string; phone: string };

const initialProducts: Product[] = [
    { name: "Hydrochloric Acid", detail: "30–33% Commercial", cas: "7647-01-0", category: "Acids", division: "Industrial Chemicals", status: "Published" },
    { name: "Caustic Soda Flakes", detail: "98% Min Purity", cas: "1310-73-2", category: "Alkalis & Industrial Chemicals", division: "Industrial Chemicals", status: "Published" },
    { name: "Poly Aluminium Chloride", detail: "18% Al2O3 Powder", cas: "1327-41-9", category: "Treatment & Conditioning Chemicals", division: "Water Treatment Chemicals", status: "Unpublished" },
    { name: "Nitric Acid", detail: "68–70% Technical", cas: "7697-37-2", category: "Acids", division: "Industrial Chemicals", status: "Published" },
    { name: "RO Antiscalant", detail: "Concentrated Liquid", cas: "6419-19-8", category: "Speciality & Supporting Chemicals", division: "Water Treatment Chemicals", status: "Draft" },
    { name: "Sodium Metabisulphite", detail: "97% Food / Tech Grade", cas: "7681-57-4", category: "Treatment & Conditioning Chemicals", division: "Water Treatment Chemicals", status: "Draft" },
];

const initialCategories: Category[] = [
    { name: "Acids", description: "Hydrochloric Acid, Nitric Acid, Sulphuric Acid, Phosphoric Acid.", division: "Industrial Chemicals", products: 4, updated: "24 Dec 2026", status: "Active" },
    { name: "Alkalis & Industrial Chemicals", description: "Caustic Soda Flakes, Caustic Soda Lye, Soda Ash, Dolomite Powder, Urea.", division: "Industrial Chemicals", products: 5, updated: "22 Dec 2026", status: "Active" },
    { name: "Treatment & Conditioning Chemicals", description: "Poly Aluminium Chloride, Ferric Chloride, Alum Powder, Hydrated Lime, Sodium Metabisulphite.", division: "Water Treatment Chemicals", products: 6, updated: "19 Dec 2026", status: "Active" },
    { name: "Speciality & Supporting Chemicals", description: "Hydrogen Peroxide, Defoamer, Citric Acid, RO Antiscalant.", division: "Both Divisions", products: 3, updated: "15 Dec 2026", status: "Active" },
];

const initialEnquiries: Enquiry[] = [
    { company: "Kaveri Textiles Pvt Ltd", contact: "R. Selvam", location: "Erode, TN", chemical: "Hydrogen Peroxide (50%)", volume: "12 MT / month", received: "27 Dec 2026", status: "New", email: "purchase@kaveritextiles.in", phone: "+91 98400 12001" },
    { company: "Cauvery Paper & Pulp", contact: "M. Aravind", location: "Trichy, TN", chemical: "Caustic Soda Flakes", volume: "8 MT", received: "26 Dec 2026", status: "New", email: "procurement@cauverypaper.in", phone: "+91 98400 12002" },
    { company: "Ennore Effluent Works", contact: "S. Lakshmi", location: "Chennai, TN", chemical: "Poly Aluminium Chloride", volume: "20 KL Tanker", received: "25 Dec 2026", status: "In Review", email: "s.lakshmi@eenoreworks.in", phone: "+91 98400 12003" },
    { company: "Bharath RO Systems", contact: "V. Prakash", location: "Hosur, TN", chemical: "RO Antiscalant", volume: "500 kg", received: "24 Dec 2026", status: "In Review", email: "orders@bharathro.in", phone: "+91 98400 12004" },
    { company: "Sri Murugan Electroplaters", contact: "K. Murugan", location: "Ambattur, TN", chemical: "Hydrochloric Acid (33%)", volume: "500 kg Drums", received: "22 Dec 2026", status: "Quoted", email: "murugan@smeplaters.in", phone: "+91 98400 12005" },
    { company: "Deccan Agro Refineries", contact: "P. Reddy", location: "Nellore, AP", chemical: "Phosphoric Acid", volume: "4 MT", received: "18 Dec 2026", status: "Closed", email: "p.reddy@deccanagro.in", phone: "+91 98400 12006" },
];

const pageCopy: Record<Section, { title: string; description: string; crumb: string }> = {
    dashboard: { title: "Welcome back, Priya", description: "PSR Chemicals catalogue health and incoming B2B enquiries as of 27 Dec 2026.", crumb: "Operations Overview" },
    products: { title: "Chemical Product Catalogue", description: "Search, filter, preview, edit, or toggle live publish status across PSR Chemicals' product lines.", crumb: "Catalogue Management" },
    categories: { title: "Category Management", description: "Organize PSR Chemicals' product catalogue across Industrial and Water Treatment divisions.", crumb: "Product Classification" },
    enquiries: { title: "Customer Enquiry Management", description: "Review quote requests from the public website, inspect requirements, and update pipeline status.", crumb: "Quote Requests & Follow-ups" },
    settings: { title: "Profile & Control Centre Settings", description: "Manage your administrator profile, notification preferences, and PSR Chemicals office details.", crumb: "Account & Office Config" },
};

function Icon({ name }: { name: "plus" | "eye" | "edit" | "trash" | "search" | "chevron" | "check" | "mail" | "building" | "close" }) {
    const paths = {
        plus: <><path d="M12 5v14M5 12h14" /></>,
        eye: <><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="3" /></>,
        edit: <><path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4 4 16.5Z" /><path d="m14.8 5.7 3.5 3.5" /></>,
        trash: <><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" /></>,
        search: <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4.5 4.5" /></>,
        chevron: <path d="m7 10 5 5 5-5" />,
        check: <path d="m5 12 4 4L19 6" />,
        mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
        building: <><path d="M4 21V5l8-2v18M12 9h8v12M8 8v1m0 4v1m0 4v1m8-1v1m0-5v1m0-4v1M2 21h20" /></>,
        close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    };
    return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

function PageHeading({ section, action }: { section: Section; action?: React.ReactNode }) {
    const copy = pageCopy[section];
    return <div className="admin-page-heading"><div><h1>{copy.title}</h1><p>{copy.description}</p></div>{action}</div>;
}

function StatusPill({ status }: { status: ProductStatus | Category["status"] }) {
    return <span className={`admin-status admin-status-${status.toLowerCase().replaceAll(" ", "-")}`}><i />{status}</span>;
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
    return <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
        <section className="admin-modal" role="dialog" aria-modal="true" aria-label={title}>
            <header><h2>{title}</h2><button className="admin-icon-button" type="button" aria-label="Close dialog" onClick={onClose}><Icon name="close" /></button></header>
            {children}
        </section>
    </div>;
}

export default function AdminScreens({ section }: { section: Section }) {
    const searchParams = useSearchParams();
    const [products, setProducts] = useState(initialProducts);
    const [categories, setCategories] = useState(initialCategories);
    const [enquiries, setEnquiries] = useState(initialEnquiries);
    const [toast, setToast] = useState("");
    const [search, setSearch] = useState("");
    const [productCategory, setProductCategory] = useState("All Categories");
    const [productStatus, setProductStatus] = useState(searchParams.get("status") === "Draft" ? "Draft" : "All Statuses");
    const [productDialog, setProductDialog] = useState<{ mode: "add" | "edit"; product: Product } | null>(null);
    const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
    const [categoryDialog, setCategoryDialog] = useState<Category | "new" | null>(null);
    const [divisionFilter, setDivisionFilter] = useState("All Divisions");
    const [categoryStatus, setCategoryStatus] = useState("All Statuses");
    const [enquiryFilter, setEnquiryFilter] = useState<"All" | EnquiryStatus>("All");
    const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
    const [settingsSaved, setSettingsSaved] = useState(false);

    useEffect(() => {
        try {
            const savedProducts = JSON.parse(window.localStorage.getItem("psr-admin-products") ?? "[]") as Product[];
            const savedCategories = JSON.parse(window.localStorage.getItem("psr-admin-categories") ?? "[]") as Category[];
            setProducts((current) => [...savedProducts, ...current.filter((item) => !savedProducts.some((saved) => saved.name === item.name))]);
            setCategories((current) => [...savedCategories, ...current.filter((item) => !savedCategories.some((saved) => saved.name === item.name))]);
        } catch {
            window.localStorage.removeItem("psr-admin-products");
            window.localStorage.removeItem("psr-admin-categories");
        }
    }, []);

    const filteredProducts = useMemo(() => products.filter((product) => {
        const matchesSearch = `${product.name} ${product.cas} ${product.detail}`.toLowerCase().includes(search.toLowerCase());
        return matchesSearch && (productCategory === "All Categories" || product.category === productCategory) && (productStatus === "All Statuses" || product.status === productStatus);
    }), [products, search, productCategory, productStatus]);

    const filteredCategories = categories.filter((category) => {
        const matchesSearch = `${category.name} ${category.description}`.toLowerCase().includes(search.toLowerCase());
        return matchesSearch && (divisionFilter === "All Divisions" || category.division === divisionFilter || category.division === "Both Divisions") && (categoryStatus === "All Statuses" || category.status === categoryStatus);
    });
    const visibleEnquiries = enquiries.filter((enquiry) => enquiryFilter === "All" || enquiry.status === enquiryFilter);

    const showToast = (message: string) => {
        setToast(message);
        window.setTimeout(() => setToast(""), 2800);
    };

    return <>
        <PageHeading section={section} action={section === "products" ? <Link className="admin-primary-button" href="/admin/products/new"><Icon name="plus" />Add Product</Link> : section === "categories" ? <Link className="admin-primary-button" href="/admin/categories/new"><Icon name="plus" />Add category</Link> : undefined} />
        {section === "dashboard" && <DashboardScreen products={products} enquiries={enquiries} onStatusChange={(enquiry, status) => setEnquiries((current) => current.map((item) => item === enquiry ? { ...item, status } : item))} />}
        {section === "products" && <ProductsScreen products={filteredProducts} categories={products.map((product) => product.category).filter((value, index, list) => list.indexOf(value) === index)} category={productCategory} status={productStatus} search={search} setSearch={setSearch} setCategory={setProductCategory} setStatus={setProductStatus} onPreview={setPreviewProduct} onEdit={(product) => setProductDialog({ mode: "edit", product })} onDelete={(product) => {
            if (product.status === "Published" && requiresProductDeleteConfirmation() && !window.confirm(`Delete published product "${product.name}"?`)) return;
            setProducts((current) => {
                const updated = current.filter((item) => item !== product);
                window.localStorage.setItem("psr-admin-products", JSON.stringify(updated));
                return updated;
            });
        }} onStatusChange={(product, status) => setProducts((current) => {
            const updated = current.map((item) => item === product ? { ...item, status } : item);
            window.localStorage.setItem("psr-admin-products", JSON.stringify(updated));
            return updated;
        })} />}
        {section === "categories" && <CategoriesScreen categories={filteredCategories} search={search} division={divisionFilter} status={categoryStatus} setSearch={setSearch} setDivision={setDivisionFilter} setStatus={setCategoryStatus} onEdit={setCategoryDialog} onDelete={(category) => setCategories((current) => {
            const updated = current.filter((item) => item !== category);
            window.localStorage.setItem("psr-admin-categories", JSON.stringify(updated));
            return updated;
        })} />}
        {section === "enquiries" && <EnquiriesScreen enquiries={visibleEnquiries} allEnquiries={enquiries} filter={enquiryFilter} setFilter={setEnquiryFilter} onStatusChange={(enquiry, status) => setEnquiries((current) => current.map((item) => item === enquiry ? { ...item, status } : item))} onInspect={setSelectedEnquiry} />}
        {section === "settings" && <SettingsScreen onSave={() => { setSettingsSaved(true); showToast("Settings saved on this device."); }} saved={settingsSaved} />}

        {productDialog && <ProductEditor key={`${productDialog.mode}-${productDialog.product.name}`} product={productDialog.product} mode={productDialog.mode} onClose={() => setProductDialog(null)} onSave={(product) => {
            setProducts((current) => {
                const updated = productDialog.mode === "add" ? [...current, product] : current.map((item) => item === productDialog.product ? product : item);
                window.localStorage.setItem("psr-admin-products", JSON.stringify(updated));
                return updated;
            });
            setProductDialog(null);
            showToast(productDialog.mode === "add" ? "Product added to this view." : "Product updated in this view.");
        }} />}
        {previewProduct && <Modal title="Product preview" onClose={() => setPreviewProduct(null)}><div className="admin-detail-list"><p><small>Chemical name</small><strong>{previewProduct.name}</strong></p><p><small>CAS number</small><strong>{previewProduct.cas}</strong></p><p><small>Category</small><strong>{previewProduct.category}</strong></p><p><small>Division</small><strong>{previewProduct.division}</strong></p><p><small>Product status</small><StatusPill status={previewProduct.status} /></p></div></Modal>}
        {categoryDialog && <CategoryEditor category={categoryDialog === "new" ? null : categoryDialog} onClose={() => setCategoryDialog(null)} onSave={(category) => {
            setCategories((current) => {
                const updated = categoryDialog === "new" ? [...current, category] : current.map((item) => item === categoryDialog ? category : item);
                window.localStorage.setItem("psr-admin-categories", JSON.stringify(updated));
                return updated;
            });
            setCategoryDialog(null);
            showToast("Category updated in this view.");
        }} />}
        {selectedEnquiry && <Modal title="Enquiry details" onClose={() => setSelectedEnquiry(null)}><div className="admin-detail-list"><p><small>Company</small><strong>{selectedEnquiry.company}</strong></p><p><small>Contact</small><strong>{selectedEnquiry.contact} · {selectedEnquiry.location}</strong></p><p><small>Chemical requested</small><strong>{selectedEnquiry.chemical}</strong></p><p><small>Requested volume</small><strong>{selectedEnquiry.volume}</strong></p><p><small>Email</small><a href={`mailto:${selectedEnquiry.email}`}>{selectedEnquiry.email}</a></p><p><small>Phone</small><a href={`tel:${selectedEnquiry.phone}`}>{selectedEnquiry.phone}</a></p><p><small>Received</small><strong>{selectedEnquiry.received}</strong></p></div></Modal>}
        {toast && <div className="admin-toast" role="status">{toast}</div>}
    </>;
}

const emptyProduct: Product = { name: "", detail: "", cas: "", category: "Acids", division: "Industrial Chemicals", status: "Draft" };

function DashboardScreen({ products, enquiries, onStatusChange }: { products: Product[]; enquiries: Enquiry[]; onStatusChange: (enquiry: Enquiry, status: EnquiryStatus) => void }) {
    const drafts = Math.max(3, products.filter((item) => item.status === "Draft").length);
    const newEnquiries = enquiries.filter((item) => item.status === "New").length;
    return <>
        <div className="admin-metrics">
            <Metric label="Published Products" value="15" note="Live on website" icon="check" tone="mint" />
            <Metric label="Draft Products" value={String(drafts)} note="Pending review" icon="edit" tone="yellow" />
            <Metric label="New Enquiries" value={String(enquiries.length)} note={`${newEnquiries} awaiting quote`} icon="mail" tone="blue" />
            <Metric label="Industries Served" value="27" note="6 application areas" icon="building" tone="mint" />
        </div>
        <div className="admin-dashboard-grid">
            <section className="admin-panel admin-recent-panel"><header className="admin-panel-heading"><div><h2>Recent Quote Enquiries</h2><p>Update enquiry status directly from the dashboard.</p></div><small>Showing 4 of {enquiries.length}</small></header>
                <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Company & Contact</th><th>Requested Chemical</th><th>Industry</th><th>Status</th></tr></thead><tbody>
                    {enquiries.slice(0, 4).map((enquiry) => <tr key={enquiry.company}><td><strong>{enquiry.company}</strong><small>{enquiry.contact} · {enquiry.location}</small></td><td>{enquiry.chemical}</td><td>{enquiry.location.includes("TN") ? "Textile / Industrial" : "Industrial"}</td><td><select className={`admin-enquiry-select status-${enquiry.status.toLowerCase().replaceAll(" ", "-")}`} aria-label={`Status for ${enquiry.company}`} value={enquiry.status} onChange={(event) => onStatusChange(enquiry, event.target.value as EnquiryStatus)}><option>New</option><option>In Review</option><option>Quoted</option><option>Closed</option></select></td></tr>)}
                </tbody></table></div>
                <div className="admin-mobile-list">{enquiries.slice(0, 4).map((enquiry) => <article key={enquiry.company}><div><strong>{enquiry.company}</strong><small>{enquiry.chemical}</small></div><select className={`admin-enquiry-select status-${enquiry.status.toLowerCase().replaceAll(" ", "-")}`} aria-label={`Status for ${enquiry.company}`} value={enquiry.status} onChange={(event) => onStatusChange(enquiry, event.target.value as EnquiryStatus)}><option>New</option><option>In Review</option><option>Quoted</option><option>Closed</option></select></article>)}</div>
            </section>
            <section className="admin-panel admin-quick-panel"><h2>Quick Actions</h2><Link className="admin-quick-action" href="/admin/products/new"><span className="admin-quick-icon mint"><Icon name="plus" /></span><span><strong>Launch 5-Step Product Wizard</strong><small>Add chemical specs &amp; SDS</small></span><b>›</b></Link><Link className="admin-quick-action" href="/admin/products?status=Draft"><span className="admin-quick-icon gray"><Icon name="edit" /></span><span><strong>Publish Draft Products ({drafts})</strong><small>Review &amp; toggle live status</small></span><b>›</b></Link><Link className="admin-inline-link" href="/admin/enquiries">View all enquiries</Link></section>
        </div>
    </>;
}

function Metric({ label, value, note, icon, tone }: { label: string; value: string; note: string; icon: string; tone: string }) {
    return <article className="admin-metric"><div className="admin-metric-top"><span>{label}</span><i className={`metric-icon ${tone}`}>{icon === "check" ? <Icon name="check" /> : icon === "mail" ? <Icon name="mail" /> : icon === "building" ? <Icon name="building" /> : <Icon name="edit" />}</i></div><div className="admin-metric-bottom"><strong>{value}</strong><small>{note}</small></div></article>;
}

function ProductsScreen({ products, categories, category, status, search, setSearch, setCategory, setStatus, onPreview, onEdit, onDelete, onStatusChange }: {
    products: Product[]; categories: string[]; category: string; status: string; search: string; setSearch: (value: string) => void; setCategory: (value: string) => void; setStatus: (value: string) => void; onPreview: (product: Product) => void; onEdit: (product: Product) => void; onDelete: (product: Product) => void; onStatusChange: (product: Product, status: ProductStatus) => void;
}) {
    return <section className="admin-panel admin-list-panel"><div className="admin-filterbar"><label className="admin-search"><Icon name="search" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search chemical name or CAS No..." /></label><div className="admin-filter-selects"><select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}><option>All Categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}><option>All Statuses</option><option>Published</option><option>Unpublished</option><option>Draft</option></select></div></div>
        <div className="admin-table-wrap"><table className="admin-table products-table"><thead><tr><th>Chemical Name</th><th>CAS No.</th><th>Category</th><th>Division</th><th>Status</th><th>Actions</th></tr></thead><tbody>{products.map((product) => <tr key={product.name}><td><strong>{product.name}</strong><small>{product.detail}</small></td><td className="admin-cas">{product.cas}</td><td>{product.category}</td><td>{product.division}</td><td><StatusPill status={product.status} /></td><td><div className="admin-row-actions"><button type="button" aria-label={`Preview ${product.name}`} title="Preview" onClick={() => onPreview(product)}><Icon name="eye" /></button><button type="button" aria-label={`Edit ${product.name}`} title="Edit" onClick={() => onEdit(product)}><Icon name="edit" /></button><button type="button" aria-label={`Delete ${product.name}`} title="Delete" onClick={() => onDelete(product)}><Icon name="trash" /></button></div></td></tr>)}</tbody></table>{products.length === 0 && <p className="admin-empty-state">No products match these filters.</p>}</div>
        <div className="admin-mobile-list">{products.map((product) => <article key={product.name}><div><strong>{product.name}</strong><small>{product.detail} · CAS {product.cas}</small></div><StatusPill status={product.status} /><div className="admin-row-actions"><button type="button" aria-label={`Preview ${product.name}`} onClick={() => onPreview(product)}><Icon name="eye" /></button><button type="button" aria-label={`Edit ${product.name}`} onClick={() => onEdit(product)}><Icon name="edit" /></button><button type="button" aria-label={`Delete ${product.name}`} onClick={() => onDelete(product)}><Icon name="trash" /></button></div></article>)}</div>
    </section>;
}

function ProductEditor({ product, mode, onClose, onSave }: { product: Product; mode: "add" | "edit"; onClose: () => void; onSave: (product: Product) => void }) {
    const [draft, setDraft] = useState(product);
    const update = (key: keyof Product, value: string) => setDraft((current) => ({ ...current, [key]: value }));
    const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); onSave(draft); };
    return <Modal title={mode === "add" ? "Add chemical product" : "Edit product"} onClose={onClose}><form className="admin-form" onSubmit={submit}>
        <label>Chemical name<input required value={draft.name} onChange={(event) => update("name", event.target.value)} /></label><label>Product specification<input value={draft.detail} onChange={(event) => update("detail", event.target.value)} /></label><label>CAS number<input value={draft.cas} onChange={(event) => update("cas", event.target.value)} /></label>
        <label>Category<select value={draft.category} onChange={(event) => update("category", event.target.value)}>{initialCategories.map((item) => <option key={item.name}>{item.name}</option>)}</select></label><label>Division<select value={draft.division} onChange={(event) => update("division", event.target.value)}><option>Industrial Chemicals</option><option>Water Treatment Chemicals</option></select></label><label>Publish status<select value={draft.status} onChange={(event) => update("status", event.target.value)}><option>Draft</option><option>Unpublished</option><option>Published</option></select></label>
        <div className="admin-form-actions"><button className="admin-secondary-button" type="button" onClick={onClose}>Cancel</button><button className="admin-primary-button" type="submit">Save product</button></div>
    </form></Modal>;
}

function CategoriesScreen({ categories, search, division, status, setSearch, setDivision, setStatus, onEdit, onDelete }: { categories: Category[]; search: string; division: string; status: string; setSearch: (value: string) => void; setDivision: (value: string) => void; setStatus: (value: string) => void; onEdit: (category: Category) => void; onDelete: (category: Category) => void }) {
    return <section className="admin-panel admin-list-panel"><div className="admin-filterbar"><label className="admin-search"><Icon name="search" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search category name or description..." /></label><div className="admin-filter-selects"><select aria-label="Filter by division" value={division} onChange={(event) => setDivision(event.target.value)}><option>All Divisions</option><option>Industrial Chemicals</option><option>Water Treatment Chemicals</option></select><select aria-label="Filter category status" value={status} onChange={(event) => setStatus(event.target.value)}><option>All Statuses</option><option>Active</option><option>Inactive</option></select></div></div>
        <div className="admin-table-wrap"><table className="admin-table categories-table"><thead><tr><th>Category Name</th><th>Division</th><th>Products</th><th>Last Updated</th><th>Status</th><th>Actions</th></tr></thead><tbody>{categories.map((category) => <tr key={category.name}><td><strong>{category.name}</strong><small>{category.description}</small></td><td>{category.division}</td><td>{category.products} products</td><td className="admin-nowrap">{category.updated}</td><td><StatusPill status={category.status} /></td><td><div className="admin-row-actions"><button type="button" aria-label={`Edit ${category.name}`} title="Edit" onClick={() => onEdit(category)}><Icon name="edit" /></button><button type="button" aria-label={`Delete ${category.name}`} title="Delete" onClick={() => onDelete(category)}><Icon name="trash" /></button></div></td></tr>)}</tbody></table>{categories.length === 0 && <p className="admin-empty-state">No categories match this search.</p>}</div>
        <div className="admin-mobile-list">{categories.map((category) => <article key={category.name}><div><strong>{category.name}</strong><small>{category.division} · {category.products} products</small></div><StatusPill status={category.status} /><div className="admin-row-actions"><button type="button" aria-label={`Edit ${category.name}`} onClick={() => onEdit(category)}><Icon name="edit" /></button><button type="button" aria-label={`Delete ${category.name}`} onClick={() => onDelete(category)}><Icon name="trash" /></button></div></article>)}</div>
    </section>;
}

function CategoryEditor({ category, onClose, onSave }: { category: Category | null; onClose: () => void; onSave: (category: Category) => void }) {
    const [name, setName] = useState(category?.name ?? "");
    const [description, setDescription] = useState(category?.description ?? "");
    const [division, setDivision] = useState(category?.division ?? "Industrial Chemicals");
    const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); onSave({ name, description, division, products: category?.products ?? 0, updated: "31 Dec 2026", status: category?.status ?? "Active" }); };
    return <Modal title={category ? "Edit category" : "Add category"} onClose={onClose}><form className="admin-form" onSubmit={submit}><label>Category name<input required value={name} onChange={(event) => setName(event.target.value)} /></label><label>Description<input value={description} onChange={(event) => setDescription(event.target.value)} /></label><label>Division<select value={division} onChange={(event) => setDivision(event.target.value)}><option>Industrial Chemicals</option><option>Water Treatment Chemicals</option><option>Both Divisions</option></select></label><div className="admin-form-actions"><button className="admin-secondary-button" type="button" onClick={onClose}>Cancel</button><button className="admin-primary-button" type="submit">Save category</button></div></form></Modal>;
}

function EnquiriesScreen({ enquiries, allEnquiries, filter, setFilter, onStatusChange, onInspect }: { enquiries: Enquiry[]; allEnquiries: Enquiry[]; filter: "All" | EnquiryStatus; setFilter: (value: "All" | EnquiryStatus) => void; onStatusChange: (enquiry: Enquiry, status: EnquiryStatus) => void; onInspect: (enquiry: Enquiry) => void }) {
    const tabs: ("All" | EnquiryStatus)[] = ["All", "New", "In Review", "Quoted", "Closed"];
    return <><div className="admin-tabs" role="tablist" aria-label="Filter enquiries">{tabs.map((tab) => <button className={filter === tab ? "is-active" : ""} key={tab} type="button" role="tab" aria-selected={filter === tab} onClick={() => setFilter(tab)}>{tab} ({tab === "All" ? allEnquiries.length : allEnquiries.filter((item) => item.status === tab).length})</button>)}</div><section className="admin-panel admin-list-panel enquiry-panel"><div className="admin-table-wrap"><table className="admin-table enquiries-table"><thead><tr><th>Company &amp; Location</th><th>Chemical Requested</th><th>Volume</th><th>Received</th><th>Status</th><th>Inspect</th></tr></thead><tbody>{enquiries.map((enquiry) => <tr key={enquiry.company}><td><strong>{enquiry.company}</strong><small>{enquiry.contact} · {enquiry.location}</small></td><td>{enquiry.chemical}</td><td>{enquiry.volume}</td><td className="admin-nowrap">{enquiry.received}</td><td><select className={`admin-enquiry-select status-${enquiry.status.toLowerCase().replaceAll(" ", "-")}`} aria-label={`Status for ${enquiry.company}`} value={enquiry.status} onChange={(event) => onStatusChange(enquiry, event.target.value as EnquiryStatus)}><option>New</option><option>In Review</option><option>Quoted</option><option>Closed</option></select></td><td><button className="admin-inspect-button" type="button" onClick={() => onInspect(enquiry)}>View details</button></td></tr>)}</tbody></table>{enquiries.length === 0 && <p className="admin-empty-state">No enquiries in this stage.</p>}</div>
        <div className="admin-mobile-list">{enquiries.map((enquiry) => <article key={enquiry.company}><div><strong>{enquiry.company}</strong><small>{enquiry.chemical} · {enquiry.volume}</small></div><select className={`admin-enquiry-select status-${enquiry.status.toLowerCase().replaceAll(" ", "-")}`} aria-label={`Status for ${enquiry.company}`} value={enquiry.status} onChange={(event) => onStatusChange(enquiry, event.target.value as EnquiryStatus)}><option>New</option><option>In Review</option><option>Quoted</option><option>Closed</option></select><button className="admin-inspect-button" type="button" onClick={() => onInspect(enquiry)}>View details</button></article>)}</div>
    </section></>;
}

function SettingsScreen({ onSave, saved }: { onSave: () => void; saved: boolean }) {
    const [settings, setSettings] = useState({
        fullName: "Priya Nair",
        email: "priya.nair@psrchemicals.in",
        office: "10/2, Nammalvar Nagar, Balaji Nagar Extn, North Korattur, Chennai – 600076",
        notifyEnquiries: true,
        confirmDelete: true,
    });

    useEffect(() => {
        try {
            const stored = window.localStorage.getItem("psr-admin-settings");
            if (stored) setSettings((current) => ({ ...current, ...JSON.parse(stored) }));
        } catch {
            window.localStorage.removeItem("psr-admin-settings");
        }
    }, []);

    return <form className="admin-settings-form" onSubmit={(event) => {
        event.preventDefault();
        window.localStorage.setItem("psr-admin-settings", JSON.stringify(settings));
        onSave();
    }}><section className="admin-settings-section"><h2>Administrator Profile</h2><div className="admin-settings-grid"><label>Full Name<input name="fullName" value={settings.fullName} onChange={(event) => setSettings((current) => ({ ...current, fullName: event.target.value }))} /></label><label>Email Address<input name="email" type="email" value={settings.email} onChange={(event) => setSettings((current) => ({ ...current, email: event.target.value }))} /></label></div></section><section className="admin-settings-section"><h2>Office &amp; Enquiries Address</h2><label>Registered Office<input name="office" value={settings.office} onChange={(event) => setSettings((current) => ({ ...current, office: event.target.value }))} /></label><label className="admin-checkbox"><input name="notifyEnquiries" type="checkbox" checked={settings.notifyEnquiries} onChange={(event) => setSettings((current) => ({ ...current, notifyEnquiries: event.target.checked }))} /><span>Notify on new website quote enquiries</span></label><label className="admin-checkbox"><input name="confirmDelete" type="checkbox" checked={settings.confirmDelete} onChange={(event) => setSettings((current) => ({ ...current, confirmDelete: event.target.checked }))} /><span>Require confirmation before deleting published chemicals</span></label></section><div className="admin-settings-actions"><span role="status">{saved ? "Saved" : ""}</span><button className="admin-primary-button" type="submit">Save settings</button></div></form>;
}

function requiresProductDeleteConfirmation() {
    try {
        const stored = window.localStorage.getItem("psr-admin-settings");
        return stored === null || JSON.parse(stored).confirmDelete !== false;
    } catch {
        return true;
    }
}