import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { organisation } from "@/content/organisation";
import { links } from "@/lib/links";
import { Kerb } from "./kerb";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const { address, email, phone, social } = organisation;

  return (
    <footer>
      <Kerb />
      <div className={styles.footer}>
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.stone}>
            <Image src={logo} alt="Even Cargo" width={96} height={96} />
          </div>

          <address className={styles.address}>
            {address.street}
            <br />
            {address.city} {address.postcode}
            <br />
            <a href={`mailto:${email}`}>{email}</a>
            <br />
            <a href={phone.href}>{phone.display}</a>
          </address>

          <nav aria-label="Footer">
            <ul>
              <li>
                <Link href={links.work}>Our work</Link>
              </li>
              <li>
                <Link href={links.impact}>Our impact</Link>
              </li>
              <li>
                <Link href={links.stories}>Women&rsquo;s stories</Link>
              </li>
              <li>
                <Link href={links.contact}>Get in touch</Link>
              </li>
            </ul>
          </nav>

          <ul aria-label="Social media">
            {social.map(({ name, href }) => (
              <li key={name}>
                <a href={href} rel="noopener">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
