import PageHeader from "@/app/components/header";
import Link from "next/link";
import { Suspense } from "react";
import { getArtworks } from "@/app/lib/artworks";
import styles from "./page.module.css";
import searchStyles from "@/app/components/search.module.css";


export const metadata={
    title: 'Browse'
};

// TODO: Have this page display a list of artworks
// Should also make it able to display only favourites if toggled.

async function ArtworksList({ query, page }) {
    let result;

    try {
        result = await getArtworks(query, page);
    } catch (error) {
        return (
            <div className="statusState statusStateError" role="alert">
                <strong>Couldn’t load artworks</strong>
                <span>{error.message || "Please try again later."}</span>
            </div>
        );
    }

    const { artworks, pagination } = result;

    return (
        <>
            {artworks.length > 0 ? (
                <ul className={styles.artworkGrid}>
                    {artworks.map((artwork) => (
                        <li className={styles.card} key={artwork.id}>
                            <img
                                className={styles.image}
                                src={artwork.imageId ? `/api/artwork/image/${artwork.imageId}` : undefined}
                                alt={artwork.title}
                                loading="lazy"
                            />
                            <div className={styles.cardContent}>
                                <h2 className={styles.artworkTitle}>
                                    <Link href={`/artworks/${artwork.id}`}>
                                        {artwork.title}
                                    </Link>
                                </h2>
                                <p className={styles.metadata}><strong>Artist:</strong> {artwork.artist}</p>
                                <p className={styles.metadata}><strong>Date:</strong> {artwork.date}</p>
                                {artwork.classification && (
                                    <p className={styles.metadata}><strong>Type:</strong> {artwork.classification}</p>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="statusState" role="status">
                    <strong>No items yet</strong>
                    <span>No artworks match this view.</span>
                </div>
            )}
            <nav className={styles.pagination} aria-label="Artwork pages">
                {page > 1 && (
                    <Link className={`${styles.pageButton} ${styles.pagePrevious}`} href={makePageHref(query, page - 1)}>
                        Previous
                    </Link>
                )}
                <form action="/artworks" className={styles.pageForm}>
                    {query && <input type="hidden" name="q" value={query} />}
                    <label htmlFor="artwork-page">Page</label>
                    <input
                        id="artwork-page"
                        className={styles.pageInput}
                        type="number"
                        name="page"
                        min="1"
                        step="1"
                        required
                        defaultValue={page}
                    />
                </form>
                {pagination.hasNextPage && (
                    <Link className={`${styles.pageButton} ${styles.pageNext}`} href={makePageHref(query, page + 1)}>
                        Next
                    </Link>
                )}
            </nav>
        </>
    );
}

function makePageHref(query, page) {
    const params = new URLSearchParams({ page: String(page) });
    if (query) {
        params.set("q", query);
    }
    return `/artworks?${params.toString()}`;
}

async function BrowseContent({ searchParams }) {
    const params = await searchParams;
    const query = typeof params.q === "string" ? params.q : "";
    const requestedPage = typeof params.page === "string" ? Number(params.page) : 1;
    const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

    return (
        <>
            <div className={styles.headingRow}>
                <h1 className={styles.title}>Art Browsing</h1>
                <form action="/artworks" className={searchStyles.search} role="search">
                    <input
                        type="search"
                        name="q"
                        aria-label="Search artworks"
                        placeholder="Search artworks"
                        defaultValue={query}
                    />
                    <button type="submit">Search</button>
                </form>
            </div>
            <Suspense fallback={
                <div className="statusState" role="status">
                    <strong>Loading artworks...</strong>
                </div>
            }>
                <ArtworksList query={query} page={page} />
            </Suspense>
            </>
        );
    }

    // Routed by /artworks
    export default function ArtworksListPage({ searchParams }) {
        return (
            <>
                <PageHeader></PageHeader>
                <main>
                    <Suspense fallback={
                        <div className="statusState" role="status">
                            <strong>Loading artworks...</strong>
                        </div>
                    }>
                        <BrowseContent searchParams={searchParams} />
                    </Suspense>
                </main>
            </>
        );
    }
