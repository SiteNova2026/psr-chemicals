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

export default function ContactContent() {
    return (
        <main className="contact-content">
            <div className="contact-layout max-w-screen">
                <div className="contact-left">
                    <section className="contact-card office-card" aria-labelledby="office-heading">
                        <h2 id="office-heading">Office Address</h2>
                        <div className="office-details">
                            <div className="office-detail">
                                <LocationIcon className="contact-icon" />
                                <address>
                                    10/2, Nammalvar Nagar,<br />
                                    Balaji Nagar Extn,<br />
                                    North Korattur,<br />
                                    Chennai - 600076.
                                </address>
                            </div>

                            <div className="office-detail">
                                <PhoneIcon className="contact-icon " />
                                <p>
                                    <strong>Business Phone</strong>
                                    <span>Placeholder - Official business phone number to be updated</span>
                                </p>
                            </div>

                            <div className="office-detail">
                                <MessageIcon className="contact-icon " />
                                <p>
                                    <strong>WhatsApp</strong>
                                    <span>Placeholder - Official WhatsApp contact number to be updated</span>
                                </p>
                            </div>

                            <div className="office-detail">
                                <MailIcon className="contact-icon " />
                                <p>
                                    <strong>Official Email</strong>
                                    <span>Placeholder - Official business email address to be updated</span>
                                </p>
                            </div>

                            <p className="availability">Need urgent or availability for specific chemical quantities?</p>
                            <Link className="quotation-link" href="/get-quotes">Open Quotation Request Form</Link>
                        </div>
                    </section>

                    
                </div>

                <section className="contact-card enquiry-card" aria-label="Send an enquiry">
                    <form onSubmit={(event) => event.preventDefault()}>
                        <div className="form-row">
                            <label>
                                <span>Name<sup>*</sup></span>
                                <input name="name" placeholder="Your full name" required />
                            </label>
                            <label>
                                <span>Company<sup>*</sup></span>
                                <input name="company" placeholder="Company name" required />
                            </label>
                        </div>

                        <div className="form-row">
                            <label>
                                <span>Email<sup>*</sup></span>
                                <input name="email" type="email" placeholder="name@company.com" required />
                            </label>
                            <label>
                                <span>Phone<sup>*</sup></span>
                                <input name="phone" type="tel" placeholder="+91  ..." required />
                            </label>
                        </div>

                        <label>
                            <span>Enquiry Type</span>
                            <select name="enquiryType" defaultValue="Industrial Bulk Chemicals">
                                <option>Industrial Bulk Chemicals</option>
                                <option>Water Treatment Chemicals</option>
                                <option>Speciality Chemicals</option>
                                <option>Quotation Request</option>
                            </select>
                        </label>

                        <label>
                            <span>Message<sup>*</sup></span>
                            <textarea
                                name="message"
                                placeholder="Tell us about the chemicals, quantities, or specifications you are looking for..."
                                required
                            />
                        </label>

                        <button type="submit">Send Enquiry</button>
                    </form>
                </section>
               < LocationMap/>
            </div>
        </main>
    );
}
