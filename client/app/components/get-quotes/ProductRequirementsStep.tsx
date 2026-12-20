import type { FormEvent } from "react";
import productsData from "../../../public/data/products/products-catalogue.json";
import type { QuoteCopy, QuoteItem } from "./quoteTypes";

type Product = (typeof productsData.products)[number];
type ItemField = keyof Omit<QuoteItem, "id">;

type ProductRequirementsStepProps = {
    copy: QuoteCopy;
    items: QuoteItem[];
    onAdd: () => void;
    onChange: (id: number, field: ItemField, value: string) => void;
    onContinue: () => void;
    onRemove: (id: number) => void;
};

function displayProductName(product: Product | undefined, name: string) {
    return product?.formula ? `${name} (${product.formula})` : name;
}

export default function ProductRequirementsStep({
    copy,
    items,
    onAdd,
    onChange,
    onContinue,
    onRemove,
}: ProductRequirementsStepProps) {
    const firstProduct = productsData.products.find((product) => product.name === items[0]?.productName);

    function handleContinue(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        onContinue();
    }

    return (
        <form onSubmit={handleContinue}>
            <div className="quote-selected-banner">
                <span>{items.length === 1 ? copy.selectedProduct : copy.selectedProducts}: <strong>
                    {items.map((item) => displayProductName(
                        productsData.products.find((product) => product.name === item.productName),
                        item.productName,
                    )).join(", ")}
                </strong></span>
                {items.length === 1 && <span>{firstProduct?.category}</span>}
            </div>

            <div className="quote-items">
                {items.map((item, index) => (
                    <div className="quote-item" key={item.id}>
                        <p className="items-count">{copy.itemLabel} {String(index + 1).padStart(2, "0")}</p>
                        {items.length > 1 && (
                            <button
                                aria-label={`Remove product ${index + 1}`}
                                className="quote-remove-item"
                                onClick={() => onRemove(item.id)}
                                type="button"
                            >
                                Remove
                            </button>
                        )}
                        <div className="quote-item-fields">
                            <label>
                                <span>{copy.productLabel}<sup>*</sup></span>
                                <select onChange={(event) => onChange(item.id, "productName", event.target.value)} value={item.productName}>
                                    {productsData.products.map((product) => (
                                        <option key={product.name} value={product.name}>{displayProductName(product, product.name)}</option>
                                    ))}
                                </select>
                            </label>
                            <label>
                                <span>{copy.quantityLabel}<sup>*</sup></span>
                                <input
                                    min="0.01"
                                    onChange={(event) => onChange(item.id, "quantity", event.target.value)}
                                    placeholder={copy.quantityPlaceholder}
                                    required
                                    step="any"
                                    type="text"
                                    value={item.quantity}
                                />
                            </label>
                            <label>
                                <span>{copy.unitLabel}<sup>*</sup></span>
                                <select onChange={(event) => onChange(item.id, "unit", event.target.value)} value={item.unit}>
                                    {copy.units.map((unit) => <option key={unit}>{unit}</option>)}
                                </select>
                            </label>
                        </div>
                    </div>
                ))}
            </div>

            <div className="quote-form-actions">
                <button className="quote-add-button" onClick={onAdd} type="button">
                    <span aria-hidden="true">+</span> {copy.addProduct}
                </button>
                <button className="quote-primary-button" type="submit">
                    {copy.continueLabel}<span aria-hidden="true">→</span>
                </button>
            </div>
        </form>
    );
}