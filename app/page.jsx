"use client";
import Link from "next/link"

// TODO 0 — Imports
import { useState, useEffect } from "react";
import styles from "./filmotheque.module.css";

export default function Filmotheque() {

  // TODO 1 — useState
  const [films, setFilms] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [filtreGenre, setFiltreGenre] = useState("Tous");
  const [aRegarder, setARegarder] = useState([]);


  // TODO 2 — useEffect fetch 

  useEffect(() => {

    fetch("/api/films")
      .then(response => response.json()) // convertit en objet JS - response = la réponse brute du serveur
      .then(data => setFilms(data)); // data = le tableau JS après conversion

  }, []);

  // TODO 12 — useEffect lecture localStorage 
  useEffect(() => {
    const sauvegarde = localStorage.getItem("aRegarder"); // lit ce qui est sauvegardé
    if (sauvegarde !== null) {
      setARegarder(JSON.parse(sauvegarde));
    } //  on convertit en tableau avec JSON.parse() et on met à jour l'état
  }, []);

  // TODO 13 — useEffect écriture localStorage 
  useEffect(() => {
    localStorage.setItem("aRegarder", JSON.stringify(aRegarder));
  }, [aRegarder]); // À chaque fois que tu ajoutes/retires un film, aRegarder change, et tu sauvegardes la nouvelle liste dans le localStorage // JSON.stringify() convertit le tableau en texte pour le stocker

  // TODO 3 — genres 
  const genres = ["Tous", ...new Set(films.map(film => film.genre))]; // parcourir - chaque film est l'élément d'un tableau qui s'appelle films

  // TODO 4 — filmsFiltres 
  const filmsFiltres = films.filter(film => {
    const correspondGenre = filtreGenre === "Tous" || film.genre === filtreGenre;
    const correspondRecherche = film.titre.toLowerCase (). includes(recherche.toLowerCase()) ||
    film.realisateur.toLowerCase().includes(recherche.toLowerCase());
    return correspondGenre && correspondRecherche;
    // à chaque lettre tapée, recherche se mettra à jour automatiquement, et filmsFiltres se recalculera tout seul
  }
  );

  // TODO 5 — toggleARegarder ici
  function toggleARegarder(id) {

    if(aRegarder.includes(id)){
      // retirer : garder tous sauf celui-là
      setARegarder(aRegarder.filter(i => i !== id));
    } else {
      // ajouter : copier le tableau et ajouter le nouvel id
      setARegarder([...aRegarder, id]);
    }

  }

  // TODO 6 — afficherNote ici
  function afficherNote(note) { 
    
    const arrondi = Math.round(note);
    // répéter "★" autant de fois que la note arrondie 
    // puis compléter avec des "☆" pour arriver à 5 étoiles
    return "★".repeat(arrondi) + "☆".repeat(5 - arrondi); 
  
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.titre}>🎬 Filmothèque</h1>
        <p className={styles.sousTitre}>🎬 {aRegarder.length} film(s) à regarder</p>
      </header>
      <main className={styles.main}>
        <input type="text" placeholder="🔍 Rechercher un film ou un réalisateur..." className={styles.recherche}

         value = {recherche}
         onChange={e => setRecherche(e.target.value)}
        />
        <div className={styles.genres}>
          {genres.map(genre => (
            <button
              key = {genre}
              onClick={() => setFiltreGenre(genre)} 
              className={filtreGenre === genre ? styles.genreActif : styles.genre }
              >
              {genre}
            </button>

          ))}
        </div>
        <p className={styles.compteur}><strong>{filmsFiltres.length}</strong> film(s) trouvé(s)</p>
        <div className={styles.grille}>
          {filmsFiltres.map(film => (
            <Link key={film.id} href={`/films/${film.id}`} className={styles.carte}>
              <div className={styles.carteImage}>{film.image}</div>
              <h2 className={styles.carteTitre}>{film.titre}</h2>
              <div className={styles.carteRealisateur}>{film.realisateur}</div>
              <div className={styles.carteAnnee}>{film.annee}</div>
              <div className={styles.carteBadge}>{film.genre}</div>
              <div className={styles.carteNote}>{afficherNote(film.note)}</div>
                <div className={styles.carteSynopsis}>{film.synopsis}</div>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleARegarder(film.id);
                  }}
                  className={aRegarder.includes(film.id) ? styles.boutonARegarderActif : styles.boutonARegarder}
                >
                  {aRegarder.includes(film.id) ? "✅ Dans ma liste" : "🎬 À regarder"}
                </button>
              
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}