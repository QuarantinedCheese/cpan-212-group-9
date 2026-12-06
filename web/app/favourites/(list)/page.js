import PageHeader from "@/app/components/header";
import FavouritesSearch from "@/app/components/search-favs";
import styles from "./favourites-page.module.css";



export const metadata={
    title: 'Browse'
};

// TODO: Have this page display a list of artworks
// Should also make it able to display only favourites if toggled.


// Routed by /artworks
export default function ArtworksListPage() {
    return (
        <>
        <PageHeader></PageHeader>
        <main className={styles.page}>
            <h1 className={styles.title}>Browse Favourites</h1>
            <FavouritesSearch/>
        </main>
        </>
    );
}
