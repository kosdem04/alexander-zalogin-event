import { contactLinks } from "../data/contactLinks";
import styles from "./Footer.module.css";

const instagramUsername = "alex_zalogin_event";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <strong>Александр Залогин - Ведущий мероприятий, где важны люди</strong>
          <p>Свадьбы, корпоративы, юбилеи, выпускные, статусные вечера и масштабные события.</p>
        </div>
        <div className={styles.contacts}>
          <span className={styles.contactsTitle}>ТЫК ↓</span>
          <a href={contactLinks.phoneHref}>{contactLinks.phoneDisplay}</a>
          <a href={contactLinks.telegramHref} target="_blank" rel="noreferrer">
            Telegram: {contactLinks.telegramHandle}
          </a>
          <a href={`https://www.instagram.com/${instagramUsername}/`} target="_blank" rel="noreferrer">
            Нельзяграм: @{instagramUsername}
          </a>
        </div>
      </div>
    </footer>
  );
}
