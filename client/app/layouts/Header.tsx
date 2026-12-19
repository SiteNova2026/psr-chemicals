"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import "../styles/layout/Header.scss";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Industries We Serve", href: "/industries-we-serve" },
  { label: "Water Treatment", href: "/water-treatment" },
  { label: "Contact Us", href: "/contact-us" },
];

const products = [
  { label: "All Products", href: "/products" },
  { label: "Acids", href: "/products#acids" },
  {
    label: "Alkalis & Industrial Chemicals",
    href: "/products/alkalis-industrial-chemicals",
  },
  {
    label: "Treatment & Conditioning Chemicals",
    href: "/products/treatment-conditioning-chemicals",
  },
  {
    label: "Speciality & Supporting Chemicals",
    href: "/products/speciality-supporting-chemicals",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <Link aria-label="PSR Chemicals home" className="brand" href="/">
        <Image
          alt="PSR Chemicals"
          className="brand-logo"
          height={84}
          priority
          src="/images/logo.png"
          width={126}
        />
      </Link>
      <nav aria-label="Main navigation" className="main-navigation">
        {navigation.slice(0, 2).map((item) => (
          <Link
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`navigation-link${isActive(item.href) ? " is-active" : ""}`}
            href={item.href}
            key={item.label}
          >
            {item.label}
          </Link>
        ))}
        <details className="products-menu">
          <summary className={`navigation-link has-chevron${pathname.startsWith("/products") ? " is-active" : ""}`}>
            Products
            <Image
              alt=""
              aria-hidden="true"
              className="products-chevron"
              height={5}
              src="/svg/down-arrow.svg"
              width={9}
            />
          </summary>
          <div className="products-dropdown">
            {products.map((item) => (
              <Link
                className="products-dropdown-link"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </details>
        {navigation.slice(2).map((item) => (
          <Link
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`navigation-link${isActive(item.href) ? " is-active" : ""}`}
            href={item.href}
            key={item.label}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Link className="button button-primary quote-button quote-button-desktop" href="/get-quotes">
        Request a Quote
      </Link>

      <button
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="menu-button"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-bar">
          <Link
            aria-label="PSR Chemicals home"
            className="brand mobile-brand"
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              alt="PSR Chemicals"
              height={84}
              priority
              src="/images/logo.png"
              width={126}
            />
          </Link>
          <button
            aria-label="Close navigation menu"
            className="close-button"
            onClick={() => setMenuOpen(false)}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="mobile-navigation">
          {navigation.slice(0, 2).map((item) => (
            <Link
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`mobile-navigation-link${isActive(item.href) ? " is-active" : ""}`}
              href={item.href}
              key={item.label}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <details className="mobile-products-menu">
            <summary className={`mobile-navigation-link has-chevron${pathname.startsWith("/products") ? " is-active" : ""}`}>
              Products
              <Image
                alt=""
                aria-hidden="true"
                className="mobile-products-chevron"
                height={5}
                src="/svg/down-arrow.svg"
                width={9}
              />
            </summary>
            <div className="mobile-products-dropdown">
              {products.map((item) => (
                <Link
                  href={item.href}
                  key={item.label}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
          {navigation.slice(2).map((item) => (
            <Link
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`mobile-navigation-link${isActive(item.href) ? " is-active" : ""}`}
              href={item.href}
              key={item.label}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className="button button-primary quote-button quote-button-mobile"
          href="/get-quotes"
          onClick={() => setMenuOpen(false)}
        >
          Request a Quote
        </Link>
      </div>
    </header>
  );
}
