import QuoteAddressCard from "./QuoteAddressCard";
import type { QuoteCopy } from "./quoteTypes";

type QuoteSidebarProps = {
    copy: QuoteCopy;
};

export default function QuoteSidebar({ copy }: QuoteSidebarProps) {
    return (
        <aside className="quote-sidebar" aria-label={copy.guidelinesTitle}>
            <section className="quote-guidelines">
                <h2>{copy.guidelinesTitle}</h2>
                {copy.guidelines.map((guideline) => (
                    <div className="quote-guideline" key={guideline.title}>
                        <h3>{guideline.title}</h3>
                        <p>{guideline.description}</p>
                    </div>
                ))}
            </section>
            <QuoteAddressCard copy={copy} />
        </aside>
    );
}