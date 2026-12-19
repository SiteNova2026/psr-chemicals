import type { QuoteCopy } from "./quoteTypes";

type QuoteStepperProps = {
    copy: QuoteCopy;
    productCount: number;
    step: 1 | 2;
};

export default function QuoteStepper({ copy, productCount, step }: QuoteStepperProps) {
    return (
        <div className="quote-stepper" aria-label="Quotation steps">
            <div className={`quote-step${step === 1 ? " is-active" : " is-complete"}`}>
                <span>Step 01</span>
                <strong>{copy.steps[0]}</strong>
            </div>
            <span className="quote-step-divider" aria-hidden="true">/</span>
            <div className={`quote-step${step === 2 ? " is-active" : ""}`}>
                <span>Step 02</span>
                <strong>{copy.steps[1]}</strong>
            </div>
            <p className="quote-selected-count">{productCount} {productCount === 1 ? "Product" : "Products"} selected</p>
        </div>
    );
}