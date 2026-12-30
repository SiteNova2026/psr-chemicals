"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";

type ProductDraft = {
    name: string;
    category: string;
    division: string;
    sku: string;
    visibility: string;
    cas: string;
    formula: string;
    purity: string;
    physicalState: string;
    specificGravity: string;
    phRange: string;
    technicalSummary: string;
    applications: string[];
    functionalRoles: string;
    packageOptions: string;
    hazardClassification: string;
    imageName: string;
    safetyFileName: string;
};

const steps = ["Basic Info", "Chemical Specs", "Industries", "Media & Safety", "Review & Publish"];
const applicationAreas = [
    "Effluent & Process Conditioning",
    "Wastewater Treatment (WWTP)",
    "Zero Liquid Discharge (ZLD)",
    "Manufacturing",
    "Chemical Processing",
    "Textile Industry",
    "RO & Membrane Systems",
    "Paper & Pulp Processing",
    "Metal Surface Treatment",
];

const blankDraft: ProductDraft = {
    name: "",
    category: "Treatment & Conditioning Chemicals",
    division: "Water Treatment Chemicals",
    sku: "",
    visibility: "Draft",
    cas: "",
    formula: "",
    purity: "",
    physicalState: "",
    specificGravity: "",
    phRange: "",
    technicalSummary: "",
    applications: [],
    functionalRoles: "",
    packageOptions: "",
    hazardClassification: "",
    imageName: "",
    safetyFileName: "",
};

const categories = [
    "Acids",
    "Alkalis & Industrial Chemicals",
    "Treatment & Conditioning Chemicals",
    "Speciality & Supporting Chemicals",
];

function StepIcon({ kind }: { kind: "back" | "next" | "upload" | "publish" }) {
    const paths = {
        back: <path d="m14 18-6-6 6-6M8 12h12" />,
        next: <path d="M4 12h16m-6-6 6 6-6 6" />,
        upload: <><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M20 16.5v2A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-2" /></>,
        publish: <><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M5 13v6h14v-6" /></>,
    };
    return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[kind]}</svg>;
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
    return <label className={`wizard-field ${className}`}><span>{label}</span>{children}</label>;
}

export default function ProductWizard() {
    const router = useRouter();
    const panelRef = useRef<HTMLElement>(null);
    const [step, setStep] = useState(0);
    const [draft, setDraft] = useState<ProductDraft>(blankDraft);
    const [categoryOptions, setCategoryOptions] = useState(categories);
    const [message, setMessage] = useState("");

    useEffect(() => {
        try {
            const savedDraft = window.localStorage.getItem("psr-admin-product-draft");
            if (savedDraft) setDraft({ ...blankDraft, ...JSON.parse(savedDraft) });
            const savedCategories = JSON.parse(window.localStorage.getItem("psr-admin-categories") ?? "[]") as { name?: string }[];
            setCategoryOptions((current) => [...new Set([...current, ...savedCategories.map((item) => item.name).filter((name): name is string => Boolean(name))])]);
        } catch {
            window.localStorage.removeItem("psr-admin-product-draft");
        }
    }, []);

    const update = <Key extends keyof ProductDraft>(key: Key, value: ProductDraft[Key]) => {
        setDraft((current) => ({ ...current, [key]: value }));
        setMessage("");
    };

    const next = () => {
        const invalidField = panelRef.current?.querySelector<HTMLElement>(":invalid");
        if (invalidField instanceof HTMLInputElement || invalidField instanceof HTMLSelectElement || invalidField instanceof HTMLTextAreaElement) {
            invalidField.reportValidity();
            invalidField.focus();
            return;
        }
        setStep((current) => Math.min(current + 1, steps.length - 1));
    };

    const saveDraft = () => {
        window.localStorage.setItem("psr-admin-product-draft", JSON.stringify(draft));
        setMessage("Draft saved on this device.");
    };

    const publish = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (step < steps.length - 1) {
            next();
            return;
        }
        const existing = JSON.parse(window.localStorage.getItem("psr-admin-products") ?? "[]") as Record<string, unknown>[];
        const product = {
            ...draft,
            detail: draft.purity || draft.technicalSummary,
            cas: draft.cas,
            status: draft.visibility === "Published" ? "Published" : draft.visibility === "Unpublished" ? "Unpublished" : "Draft",
            createdAt: new Date().toISOString(),
        };
        window.localStorage.setItem("psr-admin-products", JSON.stringify([product, ...existing]));
        window.localStorage.removeItem("psr-admin-product-draft");
        router.push("/admin/products");
    };

    const toggleApplication = (area: string) => {
        update("applications", draft.applications.includes(area) ? draft.applications.filter((item) => item !== area) : [...draft.applications, area]);
    };

    return <div className="admin-create-page">
        <header className="admin-create-header">
            <div className="admin-create-title"><Link className="admin-secondary-button" href="/admin/products"><StepIcon kind="back" />Back to Products</Link><strong>Add New Chemical Product{step > 0 ? ` — Step ${step + 1} of 5` : ""}</strong></div>
            <button className="admin-secondary-button" type="button" onClick={saveDraft}>Save as draft</button>
        </header>
        <main className="admin-create-main">
            <nav className="admin-wizard-steps" aria-label="Product creation steps">{steps.map((label, index) => <button className={`wizard-step${index === step ? " is-current" : index < step ? " is-complete" : ""}`} type="button" key={label} onClick={() => index < step && setStep(index)} disabled={index > step}><span>Step {index + 1}{index < step ? " ✓" : ""}</span><strong>{label}</strong></button>)}</nav>
            <form className="admin-wizard-panel" onSubmit={publish}>
                <section className="admin-wizard-content" ref={panelRef}>
                    {step === 0 && <>
                        <div className="wizard-heading"><h1>1. Basic Product &amp; Division Info</h1><p>Define the chemical name, category, and PSR Chemicals business division.</p></div>
                        <div className="wizard-fields-grid basic-fields">
                            <Field label="Product Name *" className="wizard-span-two"><input required autoFocus value={draft.name} onChange={(event) => update("name", event.target.value)} placeholder="e.g. Ferric Chloride" /></Field>
                            <Field label="Product Category *"><select required value={draft.category} onChange={(event) => update("category", event.target.value)}>{categoryOptions.map((item) => <option key={item}>{item}</option>)}</select></Field>
                            <Field label="Business Division *"><select required value={draft.division} onChange={(event) => update("division", event.target.value)}><option>Water Treatment Chemicals</option><option>Industrial Chemicals</option></select></Field>
                            <Field label="Catalogue SKU / Code"><input value={draft.sku} onChange={(event) => update("sku", event.target.value)} placeholder="PSR-WTC-014" /></Field>
                            <Field label="Initial Visibility"><select value={draft.visibility} onChange={(event) => update("visibility", event.target.value)}><option>Draft</option><option>Unpublished</option><option>Published</option></select></Field>
                        </div>
                    </>}
                    {step === 1 && <>
                        <div className="wizard-heading"><h1>2. Chemical Specifications &amp; CAS</h1><p>Provide technical identifiers, purity grades, and concentration ranges for B2B buyers.</p></div>
                        <div className="wizard-fields-grid specs-fields">
                            <Field label="CAS Number *"><input required value={draft.cas} onChange={(event) => update("cas", event.target.value)} placeholder="7705-08-0" /></Field>
                            <Field label="Molecular Formula"><input value={draft.formula} onChange={(event) => update("formula", event.target.value)} placeholder="FeCl3" /></Field>
                            <Field label="Purity / Assay"><input value={draft.purity} onChange={(event) => update("purity", event.target.value)} placeholder="40% Liquid / 96% Anhydrous" /></Field>
                            <Field label="Physical State"><input value={draft.physicalState} onChange={(event) => update("physicalState", event.target.value)} placeholder="Liquid Solution & Anhydrous Powder" /></Field>
                            <Field label="Specific Gravity (20°C)"><input value={draft.specificGravity} onChange={(event) => update("specificGravity", event.target.value)} placeholder="1.42 – 1.45 g/cm³" /></Field>
                            <Field label="pH Range (1% Sol.)"><input value={draft.phRange} onChange={(event) => update("phRange", event.target.value)} placeholder="1.5 – 2.2" /></Field>
                            <Field label="Technical Summary" className="wizard-span-three"><textarea rows={3} value={draft.technicalSummary} onChange={(event) => update("technicalSummary", event.target.value)} placeholder="Describe technical performance, intended use, and handling considerations." /></Field>
                        </div>
                    </>}
                    {step === 2 && <>
                        <div className="wizard-heading"><h1>3. Application Areas &amp; Industries</h1><p>Select the application areas and industries where {draft.name || "this product"} appears on the public site.</p></div>
                        <div className="wizard-applications">{applicationAreas.map((area) => <label className={`wizard-application${draft.applications.includes(area) ? " is-selected" : ""}`} key={area}><input type="checkbox" checked={draft.applications.includes(area)} onChange={() => toggleApplication(area)} /><span className="wizard-check">{draft.applications.includes(area) ? "✓" : ""}</span>{area}</label>)}</div>
                        <Field label="Key Functional Roles (Displayed on Industry Cards)"><input value={draft.functionalRoles} onChange={(event) => update("functionalRoles", event.target.value)} placeholder="Coagulation, Phosphorus Removal, Sludge Dewatering, Colour Reduction" /></Field>
                    </>}
                    {step === 3 && <>
                        <div className="wizard-heading"><h1>4. Packaging, Safety &amp; Product Image</h1><p>Add a product image, safety documentation, and standard packaging options.</p></div>
                        <div className="wizard-media-grid">
                            <div className="wizard-upload-column"><span className="wizard-label">Product Packaging Image</span><label className="wizard-upload-box"><input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => update("imageName", event.target.files?.[0]?.name ?? "")} /><StepIcon kind="upload" /><strong>{draft.imageName || "Click to select product image"}</strong><small>PNG or JPG up to 5 MB (1200×896 recommended)</small></label></div>
                            <div className="wizard-fields-grid wizard-media-fields">
                                <Field label="Standard Packaging"><input value={draft.packageOptions} onChange={(event) => update("packageOptions", event.target.value)} placeholder="50 kg HDPE Carboys / 250 kg Drums / Bulk Tanker" /></Field>
                                <Field label="UN Hazard Classification"><input value={draft.hazardClassification} onChange={(event) => update("hazardClassification", event.target.value)} placeholder="UN 2582 · Class 8 Corrosive" /></Field>
                                <Field label="MSDS / COA Document"><input type="file" accept=".pdf,.doc,.docx" onChange={(event) => update("safetyFileName", event.target.files?.[0]?.name ?? "")} /><small className="wizard-file-name">{draft.safetyFileName || "Select a safety or analysis document"}</small></Field>
                            </div>
                        </div>
                    </>}
                    {step === 4 && <>
                        <div className="wizard-heading"><h1>5. Review &amp; Publish</h1><p>Confirm all chemical details before publishing to the live PSR Chemicals catalogue.</p></div>
                        <div className="wizard-review-grid">
                            <ReviewItem label="Product Name" value={draft.name} /><ReviewItem label="CAS Number & Formula" value={`${draft.cas || "Not provided"}${draft.formula ? ` · ${draft.formula}` : ""}`} />
                            <ReviewItem label="Category" value={draft.category} /><ReviewItem label="Division" value={draft.division} />
                            <ReviewItem label="Purity / Assay" value={draft.purity || "Not provided"} /><ReviewItem label="Packaging & Hazard" value={[draft.packageOptions, draft.hazardClassification].filter(Boolean).join(" · ") || "Not provided"} />
                            <ReviewItem label="Physical State & pH" value={[draft.physicalState, draft.phRange].filter(Boolean).join(" · ") || "Not provided"} /><ReviewItem label="Specific Gravity" value={draft.specificGravity || "Not provided"} />
                            <div className="wizard-review-item wizard-span-two"><span>Technical Summary</span><p>{draft.technicalSummary || "Not provided"}</p></div>
                            <div className="wizard-review-item wizard-span-two"><span>Mapped Application Areas</span><div className="wizard-review-tags">{draft.applications.length ? draft.applications.map((area) => <span key={area}>{area}</span>) : <small>No application areas selected</small>}</div></div>
                            <ReviewItem label="Key Functional Roles" value={draft.functionalRoles || "Not provided"} className="wizard-span-two" />
                        </div>
                    </>}
                </section>
                <footer className="admin-wizard-footer">
                    {step > 0 ? <button className="admin-secondary-button" type="button" onClick={() => setStep((current) => current - 1)}><StepIcon kind="back" />Previous: {steps[step - 1]}</button> : <button className="admin-secondary-button" type="button" onClick={() => router.push("/admin/products")}>Back</button>}
                    <span className="wizard-save-message" role="status">{message}</span>
                    {step < steps.length - 1 ? <button className="admin-primary-button" type="button" onClick={next}>Next: {steps[step + 1]}<StepIcon kind="next" /></button> : <button className="admin-primary-button wizard-publish-button" type="submit"><StepIcon kind="publish" />{draft.visibility === "Published" ? "Publish to catalogue" : "Save product"}</button>}
                </footer>
            </form>
        </main>
    </div>;
}

function ReviewItem({ label, value, className = "" }: { label: string; value: string; className?: string }) {
    return <div className={`wizard-review-item ${className}`}><span>{label}</span><p>{value}</p></div>;
}