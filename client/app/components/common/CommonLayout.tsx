import type { ReactNode } from 'react';
import Link from 'next/link';
import { Manrope, Plus_Jakarta_Sans, Inter } from 'next/font/google';
import styles from "../../styles/layout/CommonLayout.module.scss";
import AtomPattern from './AtomPattern';
import type { PatternName } from '../../../public/js/atomPatterns';

const heading = Manrope({ subsets: ['latin'], weight: ['700', '800'] });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500'] });
const ui = Inter({ subsets: ['latin'], weight: ['400', '500', '600'] });

type Crumb = { label: string; href?: string };

type Props = {
    crumbs: Crumb[];
    eyebrow: string;
    title: string;
    description: string;
    pattern?: PatternName | null;
    visual?: ReactNode;
    children?: ReactNode;
};

export default function CommonLayout({
    crumbs,
    eyebrow,
    title,
    description,
    pattern = 'benzene',
    visual,
    children,
}: Props) {
    const items: Crumb[] = [{ label: 'Home', href: '/' }, ...crumbs];

    return (
        <>
            <section className={styles.hero}>
                <div className={styles.inner}>
                    <nav aria-label="Breadcrumb" className={ui.className}>
                        <ol className={styles.crumbs}>
                            {items.map((c, i) => {
                                const last = i === items.length - 1;
                                return (
                                    <li key={c.label} className={styles.crumb}>
                                        {i > 0 && <span className={styles.sep} aria-hidden="true">/</span>}
                                        {last || !c.href ? (
                                            <span className={last ? styles.current : undefined} aria-current={last ? 'page' : undefined}>{c.label}</span>
                                        ) : (
                                            <Link href={c.href}>{c.label}</Link>
                                        )}
                                    </li>
                                );
                            })}
                        </ol>
                    </nav>

                    <p className={`${styles.eyebrow} ${ui.className}`}>{eyebrow}</p>
                    <h1 className={`${styles.title} ${heading.className}`}>{title}</h1>
                    <p className={`${styles.text} ${body.className}`}>{description}</p>
                </div>

                {(visual || pattern) && (
                    <div className={styles.visual}>{visual ?? (pattern && <AtomPattern name={pattern} />)}</div>
                )}
            </section>

            {children}
        </>
    );
}