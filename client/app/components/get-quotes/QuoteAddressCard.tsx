import AtomPattern, { lightOnDark } from "../common/AtomPattern";
import { LocationIcon } from "../../../public/svg/Icons";
import type { QuoteCopy } from "./quoteTypes";

type QuoteAddressCardProps = {
    copy: QuoteCopy;
};

export default function QuoteAddressCard({ copy }: QuoteAddressCardProps) {
    return (
        <section className="quote-address-card" aria-label="Office address">
           <div className="hidden md:block"> <AtomPattern colors={lightOnDark}  name="hexagonShort" /></div>
            <p className="quote-address-kicker">{copy.addressKicker}</p>
            <div className="quote-address-details">
                <LocationIcon aria-hidden="true" className="quote-address-icon" />
                <address>{copy.addressLines.map((line) => <span key={line}>{line}</span>)}</address>
            </div>
        </section>
    );
}