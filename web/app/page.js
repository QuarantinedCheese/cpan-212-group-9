import PageHeader from "./components/header";
import HomeFeature from "./home-feature";
import { getRandomArtwork } from "./lib/artworks";
import styles from "./page.module.css";
import { Suspense } from "react";

export const metadata = {
  title: "Home",
};

async function HomeArtwork() {
  let artwork = null;
  let loadError = false;

  try {
    artwork = await getRandomArtwork();
  } catch (error) {
    console.error("Failed to load homepage artwork:", error);
    loadError = true;
  }

  return (
    <HomeFeature
      artworks={artwork ? [artwork] : []}
      initialIndex={artwork ? 0 : -1}
      loadError={loadError}
    />
  );
}

export default function HomePage() {
  return (
    <div className={styles.page}>
      <PageHeader />
      <main className={styles.main}>
        <section className={styles.intro} aria-labelledby="welcome-heading">
          <p className={styles.eyebrow}>Welcome to Art Browser</p>
          <h1 id="welcome-heading">Discover something unexpected</h1>
          <p className={styles.introText}>
            Explore a random piece from the collection
          </p>
        </section>
        <Suspense
          fallback={
            <HomeFeature
              artworks={[]}
              initialIndex={-1}
              loading
            />
          }
        >
          <HomeArtwork />
        </Suspense>
      </main>
    </div>
  );
}
