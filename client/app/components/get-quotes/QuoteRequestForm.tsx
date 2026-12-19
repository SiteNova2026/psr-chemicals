"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import productsData from "../../../public/data/products/products-catalogue.json";
import QuoteConfirmation from "./QuoteConfirmation";
import CustomerDeliveryStep from "./CustomerDeliveryStep";
import ProductRequirementsStep from "./ProductRequirementsStep";
import QuoteSidebar from "./QuoteSidebar";
import QuoteStepper from "./QuoteStepper";
import type { QuoteCopy, QuoteItem } from "./quoteTypes";
import "../../styles/get-quotes/QuoteRequestForm.scss";

export type { QuoteCopy } from "./quoteTypes";

type QuoteRequestFormProps = {
    copy: QuoteCopy;
};

function makeReferenceId() {
    const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
    return `PSR-Q-${new Date().getFullYear()}-${suffix}`;
}

export default function QuoteRequestForm({ copy }: QuoteRequestFormProps) {
    const searchParams = useSearchParams();
    const requestedProduct = searchParams.get("product") ?? "";
    const initialProduct = productsData.products.find((product) => product.name === requestedProduct)
        ?? productsData.products[0];
    const [items, setItems] = useState<QuoteItem[]>([
        { id: 1, productName: initialProduct.name, quantity: "", unit: copy.units[0] },
    ]);
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [referenceId, setReferenceId] = useState("");

    function updateItem(id: number, field: keyof Omit<QuoteItem, "id">, value: string) {
        setItems((current) => current.map((item) => item.id === id ? { ...item, [field]: value } : item));
    }

    function addItem() {
        setItems((current) => [
            ...current,
            {
                id: Math.max(...current.map((item) => item.id), 0) + 1,
                productName: productsData.products[0].name,
                quantity: "",
                unit: copy.units[0],
            },
        ]);
    }

    function submitEnquiry() {
        setReferenceId(makeReferenceId());
        setStep(3);
    }

    function resetForm() {
        setItems([{ id: 1, productName: productsData.products[0].name, quantity: "", unit: copy.units[0] }]);
        setReferenceId("");
        setStep(1);
    }

    return (
        <section className="quote-request" aria-label="Quotation request form">
            <div className="quote-request-layout max-w-screen">
                <div className="quote-main-card">
                    {step === 3 ? (
                        <QuoteConfirmation
                            copy={copy}
                            items={items}
                            onRestart={resetForm}
                            referenceId={referenceId}
                        />
                    ) : (
                        <>
                            <QuoteStepper copy={copy} productCount={items.length} step={step} />
                            {step === 1 ? (
                                <ProductRequirementsStep
                                    copy={copy}
                                    items={items}
                                    onAdd={addItem}
                                    onChange={updateItem}
                                    onContinue={() => setStep(2)}
                                    onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))}
                                />
                            ) : (
                                <CustomerDeliveryStep
                                    copy={copy}
                                    items={items}
                                    onBack={() => setStep(1)}
                                    onSubmit={submitEnquiry}
                                />
                            )}
                        </>
                    )}
                </div>
                <QuoteSidebar copy={copy} />
            </div>
        </section>
    );
}