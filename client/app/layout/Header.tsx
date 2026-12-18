import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "#about" },
  { label: "Industries We Serve", href: "#industries" },
  { label: "Water Treatment", href: "#water-treatment" },
  { label: "Contact Us", href: "#contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <Link aria-label="PSR Chemicals home" className="brand" href="#home">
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
            aria-current={item.active ? "page" : undefined}
            className={`navigation-link${item.active ? " is-active" : ""}`}
            href={item.href}
            key={item.label}
          >
            {item.label}
          </Link>
        ))}
        <details className="products-menu">
          <summary className="navigation-link">Products</summary>
          <div className="products-dropdown">
            <Link href="#products">Chemical solutions</Link>
            <Link href="#water-treatment">Water treatment</Link>
          </div>
        </details>
        {navigation.slice(2).map((item) => (
          <Link className="navigation-link" href={item.href} key={item.label}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}