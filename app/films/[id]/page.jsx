"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation"; // useParams = hook pour lire les paramètres de l'URL
import Link from "next/link"; // Link = composant Next.js pour naviguer sans recharger la page
import styles from "./filmDetail.module.css";

export default function FilmDetail() {

    const { id } = useParams(); // récupère le "1" dans /films/1 depuis l'URL
    const [film, setFilm] = useState(null); // état pour stocker les détails du film. initialisé à null car on n'a pas encore les données

    useEffect(() => {
    fetch("/api/films") // on appelle notre API qui retourne tous les films
        .then(response => response.json()) // convertit la réponse en objet JS
        .then(data => {
            // data = tableau de tous les films. on cherche le film qui a l'id correspondant à celui de l'URL
            //parcourt le tableau et retourne le premier film dont l'id correspond
            // parseInt() convertit params.id (string "1") en nombre (1) pour comparer avec film.id (number)
        const filmTrouve = data.find(f => f.id === parseInt(id));
        setFilm(filmTrouve); // met à jour l'état avec les détails du film trouvé
        });
    }, [id]); // se redéclenche si l'id dans l'URL change
        // // on fetch tous les films puis on cherche le bon film avec find() et on met à jour l'état film avec setFilm(filmTrouve)

        // tant que le film n'est pas chargé, on affiche un message

if (!film) return <p>Chargement...</p>;

 
  {/* Link vers "/" = retour à la page d'accueil sans recharger */}
  return (
    <div className={styles.container}>
      <Link href="/" className={styles.retour}>
        ← Retour à la liste
      </Link>
      
      {/* affiche infos du film récupér depuis l'API */}
      <div className={styles.carteImage}>{film.image}</div>
      <h1 className={styles.titre}>{film.titre}</h1>
      <p className={styles.info}>Réalisateur : {film.realisateur}</p>
      <p className={styles.info}>Année : {film.annee}</p>
      <p className={styles.info}>Genre : {film.genre}</p>
      <p className={styles.synopsis}>{film.synopsis}</p>
    </div>
  );
}