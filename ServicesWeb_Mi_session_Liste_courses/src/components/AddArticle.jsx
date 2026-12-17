import { useState } from "react";
import styles from "./AddArticle.module.scss";

export default function AddArticle({ onAdd }) {
  const [nom, setNom] = useState("");
  const [erreur, setErreur] = useState("");

  function handleChange(event) {
    setNom(event.target.value);
    setErreur("");
  }

  function handleClick() {
    const nomValide = nom.trim();

    if (!nomValide) {
      setErreur("Veuillez entrer un nom d'article.");
      return;
    }

    onAdd(nomValide);
    setNom("");
    setErreur("");
  }

  return (
    <section
      className={styles.addArticle}
      aria-labelledby="ajout-titre"
    >
      <h2 id="ajout-titre">Ajouter un article</h2>

      <label htmlFor="article-nom">
        Nom de l'article
      </label>

      <div className={styles.controls}>
        <input
          id="article-nom"
          name="nom"
          type="text"
          value={nom}
          onChange={handleChange}
          placeholder="Ex. : tomates"
          autoComplete="off"
        />

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleClick}
        >
          Ajouter
        </button>
      </div>

      {erreur && (
        <p role="alert" style={{ color: "red" }}>
          {erreur}
        </p>
      )}
    </section>
  );
}