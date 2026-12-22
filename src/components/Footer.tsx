import Link from "next/link";
import { contact, navLinks, offer, siteDescription, siteName } from "@/data/site";
import Button from "./Button";
import CurrentYear from "./CurrentYear";
import Icon from "./Icon";
import Logo from "./Logo";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.cta}>
          <div>
            <span className={styles.eyebrow}>Masz projekt?</span>
            <p className={styles.ctaTitle}>
              Zbudujmy razem <em>kolejną linię.</em>
            </p>
          </div>
          <Button href="/kontakt">Porozmawiajmy</Button>
        </div>

        <span className={styles.track} aria-hidden="true" />

        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo />
            <p>{siteDescription}</p>
          </div>

          <nav className={styles.col} aria-labelledby="footer-company">
            <h2 id="footer-company">Firma</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.col} aria-labelledby="footer-services">
            <h2 id="footer-services">Usługi</h2>
            <ul>
              {offer.map((item) => (
                <li key={item.slug}>
                  <Link href={`/oferta#${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={`${styles.col} ${styles.contactCol}`}>
            <h2>Kontakt</h2>
            <ul className={styles.contact}>
              <li>
                <Icon name="pin" size={18} />
                {contact.address}
              </li>
              <li>
                <Icon name="clock" size={18} />
                {contact.hours}
              </li>
            </ul>
            <Link href="/kontakt" className={styles.more}>
              Mapa i dojazd →
            </Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © <CurrentYear /> {siteName}. Wszelkie prawa zastrzeżone.
          </p>
          <a href="#top" className={styles.toTop}>
            Do góry
            <Icon name="arrowUp" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
