import styles from "./Bilan.module.scss";

export default function Bilan({
  nombreArticles,
  quantiteTotale,
  children,
}) {
  return (
    <aside className={styles.bilan}>
      <h2>Bilan de la liste</h2>

      <p>
        Nombre de lignes : <strong>{nombreArticles}</strong>
      </p>

      <p>
        Quantité totale : <strong>{quantiteTotale}</strong>
      </p>

      <div className={styles.description}>
        {children}
      </div>
    </aside>
  );
}