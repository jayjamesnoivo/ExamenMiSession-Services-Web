import styles from "./Article.module.scss";

export default function Article({
  article,
  onAugmenter,
  onDiminuer,
  onSupprimer,
}) {
  return (
    <li className={styles.article}>
      <span className={styles.nom}>
        {article.nom}
      </span>

      <span className={styles.quantite}>
        Quantité : {article.quantite}
      </span>

      <div className={styles.actions}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onAugmenter(article.id)}
          aria-label="Augmenter la quantité"
        >
          <i className="fa-solid fa-plus" aria-hidden="true"></i>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onDiminuer(article.id)}
          aria-label="Diminuer la quantité"
        >
          <i className="fa-solid fa-minus" aria-hidden="true"></i>
        </button>

        <button
          type="button"
          className={styles.supprimer}
          onClick={() => onSupprimer(article.id)}
        >
          <i className="fa-solid fa-trash" aria-hidden="true"></i>
          {" "}Supprimer
        </button>
      </div>
    </li>
  );
}
