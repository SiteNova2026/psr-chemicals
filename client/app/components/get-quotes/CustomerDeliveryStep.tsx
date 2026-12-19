import type { FormEvent } from "react";
import type { QuoteCopy, QuoteItem } from "./quoteTypes";

type CustomerDeliveryStepProps = {
    copy: QuoteCopy;
    items: QuoteItem[];
    onBack: () => void;
    onSubmit: () => void;
};

export default function CustomerDeliveryStep({ copy, items, onBack, onSubmit }: CustomerDeliveryStepProps) {
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        onSubmit();
    }

    return (
        <>
            <div className="quote-selected-banner quote-selected-edit">
                <span><span>{copy.selectedProducts}</span><strong>{items.map((item) => item.productName).join(", ")}</strong></span>
                <button onClick={onBack} type="button">{copy.editProducts}</button>
            </div>

            <form className="quote-customer-form" onSubmit={handleSubmit}>
                <div className="quote-customer-fields">
                    <label>
                        <span>{copy.customerFields.name.label}<sup>*</sup></span>
                        <input autoComplete="name" name="name" placeholder={copy.customerFields.name.placeholder} required />
                    </label>
                    <label>
                        <span>{copy.customerFields.company.label}<sup>*</sup></span>
                        <input autoComplete="organization" name="company" placeholder={copy.customerFields.company.placeholder} required />
                    </label>
                    <label>
                        <span>{copy.customerFields.email.label}<sup>*</sup></span>
                        <input autoComplete="email" name="email" placeholder={copy.customerFields.email.placeholder} required type="email" />
                    </label>
                    <label>
                        <span>{copy.customerFields.phone.label}<sup>*</sup></span>
                        <input autoComplete="tel" name="phone" placeholder={copy.customerFields.phone.placeholder} required type="tel" />
                    </label>
                    <label className="quote-location-field">
                        <span>{copy.customerFields.location.label}<sup>*</sup></span>
                        <input autoComplete="shipping address-level2" name="location" placeholder={copy.customerFields.location.placeholder} required />
                    </label>
                    <label className="quote-requirements-field">
                        <span>{copy.customerFields.requirements.label}</span>
                        <textarea name="requirements" placeholder={copy.customerFields.requirements.placeholder} rows={3} />
                    </label>
                </div>
                <div className="quote-form-actions quote-customer-actions">
                    <button className="quote-back-button" onClick={onBack} type="button">
                        <span aria-hidden="true">←</span> {copy.backLabel}
                    </button>
                    <button className="quote-primary-button" type="submit">{copy.submitLabel}</button>
                </div>
            </form>
        </>
    );
}