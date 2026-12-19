"use client";

import Link from "next/link";
import "../../styles/contact-us/ContactContent.scss";
import LocationMap from "./LocationMap";
import {
    LocationIcon,
    PhoneIcon,
    MessageIcon,
    MailIcon,
} from "../../../public/svg/Icons";

export type ContactContentData = {
    office: {
        heading: string;
        addressLines: string[];
        mapAddress: string;
        phoneLabel: string;
        phoneValue: string;
        whatsappLabel: string;
        whatsappValue: string;
        emailLabel: string;
        emailValue: string;
    };
    availabilityText: string;
    quotationLinkText: string;
    enquiry: {
        ariaLabel: string;
        nameLabel: string;
        namePlaceholder: string;
        companyLabel: string;
        companyPlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        phoneLabel: string;
        phonePlaceholder: string;
        enquiryTypeLabel: string;
        enquiryTypes: string[];
        messageLabel: string;
        messagePlaceholder: string;
        submitText: string;
    };
};

type ContactContentProps = {
    data: ContactContentData;
};

export default function ContactContent({ data }: ContactContentProps) {
    const { office, enquiry } = data;

    return (
        <main className="contact-content">
            <div className="contact-layout max-w-screen">
                <div className="contact-left">
                    <section className="contact-card office-card" aria-labelledby="office-heading">
                        <h2 id="office-heading">{office.heading}</h2>
                        <div className="office-details">
                            <div className="office-detail">
                                <LocationIcon className="contact-icon" />
                                <address>
                                    {office.addressLines.map((line, index) => (
                                        <span key={line}>
                                            {index > 0 && <br />}
                                            {line}
                                        </span>
                                    ))}
                                </address>
                            </div>

                            <div className="office-detail">
                                <PhoneIcon className="contact-icon " />
                                <p>
                                    <strong>{office.phoneLabel}</strong>
                                    <span>{office.phoneValue}</span>
                                </p>
                            </div>

                            <div className="office-detail">
                                <MessageIcon className="contact-icon " />
                                <p>
                                    <strong>{office.whatsappLabel}</strong>
                                    <span>{office.whatsappValue}</span>
                                </p>
                            </div>

                            <div className="office-detail">
                                <MailIcon className="contact-icon " />
                                <p>
                                    <strong>{office.emailLabel}</strong>
                                    <span>{office.emailValue}</span>
                                </p>
                            </div>

                            <p className="availability">{data.availabilityText}</p>
                            <Link className="quotation-link" href="/get-quotes">{data.quotationLinkText}</Link>
                        </div>
                    </section>


                </div>

                <section className="contact-card enquiry-card" aria-label={enquiry.ariaLabel}>
                    <form onSubmit={(event) => event.preventDefault()}>
                        <div className="form-row">
                            <label>
                                <span>{enquiry.nameLabel}<sup>*</sup></span>
                                <input name="name" placeholder={enquiry.namePlaceholder} required />
                            </label>
                            <label>
                                <span>{enquiry.companyLabel}<sup>*</sup></span>
                                <input name="company" placeholder={enquiry.companyPlaceholder} required />
                            </label>
                        </div>

                        <div className="form-row">
                            <label>
                                <span>{enquiry.emailLabel}<sup>*</sup></span>
                                <input name="email" type="email" placeholder={enquiry.emailPlaceholder} required />
                            </label>
                            <label>
                                <span>{enquiry.phoneLabel}<sup>*</sup></span>
                                <input name="phone" type="tel" placeholder={enquiry.phonePlaceholder} required />
                            </label>
                        </div>

                        <label>
                            <span>{enquiry.enquiryTypeLabel}</span>
                            <select name="enquiryType" defaultValue={enquiry.enquiryTypes[0]}>
                                {enquiry.enquiryTypes.map((type) => <option key={type}>{type}</option>)}
                            </select>
                        </label>

                        <label>
                            <span>{enquiry.messageLabel}<sup>*</sup></span>
                            <textarea
                                name="message"
                                placeholder={enquiry.messagePlaceholder}
                                required
                            />
                        </label>

                        <button type="submit">{enquiry.submitText}</button>
                    </form>
                </section>
                <LocationMap address={office.mapAddress} />
            </div>
        </main>
    );
}
