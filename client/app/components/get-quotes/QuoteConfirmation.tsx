import Link from "next/link";
import type { QuoteCopy, QuoteItem } from "./quoteTypes";

type QuoteConfirmationProps = {
    copy: QuoteCopy;
    items: QuoteItem[];
    onRestart: () => void;
    referenceId: string;
};

export default function QuoteConfirmation({ copy, items, onRestart, referenceId }: QuoteConfirmationProps) {
    return (
        <div className="quote-success" role="status">
            <div className="quote-success-heading">
                <span className="quote-success-check" aria-hidden="true">✓</span>
                <div>
                    <h2>{copy.successTitle}</h2>
                    <p>{copy.successMessage}</p>
                    <p className="quote-reference">{copy.referenceLabel}: <strong>{referenceId}</strong></p>
                </div>
            </div>
            <div className="quote-success-summary">
                <p>{copy.summaryLabel}</p>
                {items.map((item) => (
                    <div className="quote-summary-row" key={item.id}>
                        <span>{item.productName}</span>
                        <strong>{item.quantity} {item.unit}</strong>
                    </div>
                ))}
            </div>
            <div className="quote-success-actions">
                <button className="quote-primary-button" onClick={onRestart} type="button">{copy.anotherLabel}</button>
                <Link className="quote-secondary-button" href="/products">{copy.catalogueLabel}</Link>
            </div>
        </div>
    );
}