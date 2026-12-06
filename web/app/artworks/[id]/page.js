import { notFound } from "next/navigation";
import PageHeader from "@/app/components/header";
import FavouriteButton from "@/app/components/favourite-button";
import { getArtworkById } from "@/app/lib/artworks";
import styles from "./page.module.css";

// TODO: make this page display expanded details for an artpiece.
// There should be a button to favourite the piece, and send them to the edit page with the appropriate ID

export default async function ArtPage({params}) {
    const {id} = await params;
    console.log("Artwork ID", id);

    const artwork = await getArtworkById(id);
    console.log("Artwork", id);
    console.log("Artwork", artwork);

    if (!artwork) {
        return notFound();
    }
    return (
        <>
        <PageHeader />
        <main className={styles.main}>
            <article className={styles.detailCard}>
                <div className={styles.imagePanel}>
                    {artwork.imageId ? (
                        <img
                            className={styles.image}
                            src={`/api/artwork/image/${artwork.imageId}`}
                            alt={artwork.title}
                        />
                    ) : (
                        <p className={styles.noImage}>Image unavailable</p>
                    )}
                </div>
                <div className={styles.content}>
                    <p className={styles.eyebrow}>Artwork details</p>
                    <h1 className={styles.title}>{artwork.title}</h1>
                    {artwork.shortDescription && (
                        <p className={styles.description}>{artwork.shortDescription}</p>
                    )}
                    <dl className={styles.metadata}>
                        <div>
                            <dt>Artist</dt>
                            <dd>{artwork.artist}</dd>
                        </div>
                        <div>
                            <dt>Date</dt>
                            <dd>{artwork.date}</dd>
                        </div>
                        <div>
                            <dt>Location</dt>
                            <dd>{artwork.creationLocation}</dd>
                        </div>
                        {artwork.medium && (
                            <div>
                                <dt>Medium</dt>
                                <dd>{artwork.medium}</dd>
                            </div>
                        )}
                        {artwork.dimensions && (
                            <div>
                                <dt>Dimensions</dt>
                                <dd>{artwork.dimensions}</dd>
                            </div>
                        )}
                        {artwork.department && (
                            <div>
                                <dt>Department</dt>
                                <dd>{artwork.department}</dd>
                            </div>
                        )}
                        {artwork.classification && (
                            <div>
                                <dt>Classification</dt>
                                <dd>{artwork.classification}</dd>
                            </div>
                        )}
                        {artwork.creditLine && (
                            <div>
                                <dt>Credit line</dt>
                                <dd>{artwork.creditLine}</dd>
                            </div>
                        )}
                        <div>
                            <dt>Artwork ID</dt>
                            <dd>{artwork.id}</dd>
                        </div>
                    </dl>
                    <FavouriteButton artwork={artwork} />
                </div>
            </article>
        </main>
        </>
    );
}
      