"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./home-feature.module.css";

export default function HomeFeature({
  artworks,
  initialIndex,
  loadError,
  loading = false,
}) {
  const [randomArtwork, setRandomArtwork] = useState(
    initialIndex >= 0 ? artworks[initialIndex] : null
  );
  const [loadingAnother, setLoadingAnother] = useState(false);
  const artwork = randomArtwork;

  async function showAnotherArtwork() {
    setLoadingAnother(true);

    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await fetch("/api/artwork/random", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("The API could not load a random artwork.");
        }
        const body = await response.json();
        if (!randomArtwork || body.data.id !== randomArtwork.id) {
          setRandomArtwork(body.data);
          setLoadingAnother(false);
          return;
        }
      } catch (error) {
        console.error("Failed to load another artwork:", error);
        setRandomArtwork(null);
        setLoadingAnother(false);
        return;
      }
    }

    setLoadingAnother(false);
  }

  return (
    <section className={styles.feature} aria-label="Featured artwork">
      <article className={styles.card} aria-live="polite" aria-atomic="true">
        <div className={styles.imagePanel}>
          {artwork?.imageId ? (
            <img
              className={styles.image}
              src={`/api/artwork/image/${artwork.imageId}`}
              alt={artwork.title}
            />
          ) : (
            <p className={styles.imageFallback}>
              {artwork
                ? "Image unavailable"
                : loading
                  ? "Loading artwork..."
                  : "Artwork preview"}
            </p>
          )}
        </div>
        <div className={styles.details}>
          {artwork ? (
            <>
              <p className={styles.detailsEyebrow}>Featured artwork</p>
              <h2 className={styles.title}>
                <Link href={`/artworks/${artwork.id}`}>{artwork.title}</Link>
              </h2>
              <dl className={styles.metadata}>
                {artwork.artist && (
                  <div>
                    <dt>Artist</dt>
                    <dd>{artwork.artist}</dd>
                  </div>
                )}
                {artwork.date && (
                  <div>
                    <dt>Date</dt>
                    <dd>{artwork.date}</dd>
                  </div>
                )}
                {artwork.creationLocation && (
                  <div>
                    <dt>Location</dt>
                    <dd>{artwork.creationLocation}</dd>
                  </div>
                )}
                {artwork.medium && (
                  <div>
                    <dt>Medium</dt>
                    <dd>{artwork.medium}</dd>
                  </div>
                )}
              </dl>
            </>
          ) : (
            <>
              <p className={styles.detailsEyebrow}>
                {loading
                  ? "Loading the collection"
                  : loadError
                    ? "Collection unavailable"
                    : "No artwork to show"}
              </p>
              <h2 className={styles.title}>
                {loading
                  ? "Finding something to discover..."
                  : loadError
                    ? "We couldn't load the artwork just yet."
                    : "There's no artwork available right now."}
              </h2>
              <p className={styles.description}>
                {loading
                  ? "The collection is on its way."
                  : loadError
                    ? "Please try again when the collection service is available."
                    : "Please check back soon for something new to discover."}
              </p>
            </>
          )}
        </div>
      </article>
      <div className={styles.action}>
        <button
          className={styles.randomButton}
          type="button"
          onClick={showAnotherArtwork}
          disabled={loadingAnother || !artwork}
        >
          {loadingAnother ? "Finding another..." : "Show me another"}
        </button>
      </div>
    </section>
  );
}