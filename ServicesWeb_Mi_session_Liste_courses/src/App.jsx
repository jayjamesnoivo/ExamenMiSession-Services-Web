import { useState } from "react";
import Header from "./components/Header";
import AddArticle from "./components/AddArticle";
import Article from "./components/Article";
import Bilan from "./components/Bilan";
import { articlesInitiaux } from "./data/articles.mjs";
import styles from "./App.module.scss";

export default function App() {
  const [articles, setArticles] = useState(articlesInitiaux);

  function ajouterArticle(nom) {
    const nomValide = nom.trim();

    if (!nomValide) {
      return;
    }

    const nouvelArticle = {
      id: crypto.randomUUID(),
      nom: nomValide,
      quantite: 1,
    };

    setArticles((anciensArticles) => [
      ...anciensArticles,
      nouvelArticle,
    ]);
  }

  function augmenterQuantite(id) {
    setArticles((anciensArticles) =>
      anciensArticles.map((article) =>
        article.id === id
          ? { ...article, quantite: article.quantite + 1 }
          : article
      )
    );
  }

  function diminuerQuantite(id) {
    setArticles((anciensArticles) =>
      anciensArticles.map((article) =>
        article.id === id
          ? {
              ...article,
              quantite: Math.max(1, article.quantite - 1),
            }
          : article
      )
    );
  }

  function supprimerArticle(id) {
    setArticles((anciensArticles) =>
      anciensArticles.filter((article) => article.id !== id)
    );
  }

  const nombreArticles = articles.length;

  const quantiteTotale = articles.reduce(
    (total, article) => total + article.quantite,
    0
  );

  return (
    <div className={styles.page}>
      <main className={`container card p-20 ${styles.application}`}>
        <Header title="Ma liste de courses" />

        <AddArticle onAdd={ajouterArticle} />

        <section
          className={styles.section}
          aria-labelledby="liste-titre"
        >
          <h2 id="liste-titre" className="mb-20">
            Mes articles
          </h2>

          {articles.length === 0 ? (
            <p>Votre liste de courses est vide.</p>
          ) : (
            <ul className={styles.list}>
              {articles.map((article) => (
                <Article
                  key={article.id}
                  article={article}
                  onAugmenter={augmenterQuantite}
                  onDiminuer={diminuerQuantite}
                  onSupprimer={supprimerArticle}
                />
              ))}
            </ul>
          )}
        </section>

        <Bilan
          nombreArticles={nombreArticles}
          quantiteTotale={quantiteTotale}
        >
          <p>
            Le bilan se met à jour automatiquement après chaque
            modification de votre liste de courses.
          </p>
        </Bilan>
      </main>
    </div>
  );
}