import styles from "./Header.module.scss";

export default function Header({ title }) {
  return (
    <header className={styles.header}>
      <h1>{title}</h1>
      <p>Préparez vos achats et ajustez les quantités de votre liste.</p>
    </header>
  );
}
