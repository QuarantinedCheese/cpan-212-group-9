"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./search.module.css";

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function FavouriteCard({ favourite }) {
    const [artwork, setArtwork] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadArtwork() {
            try {
                const response = await fetch(
                    `/api/artwork/${favourite.instituteID}`,
                    { cache: "no-store" }
                );

                if (!response.ok) {
                    throw new Error("Could not load artwork.");
                }

                const body = await response.json();
                setArtwork(body.data);
                
            } catch (error) {
                setArtwork(null);
            } finally {
                setLoading(false);
            }
        }

        loadArtwork();
    }, [favourite.instituteID]);

    return (
        <li className={styles.card}>
            {loading ? (
                <div className={styles.imageFallback} role="status">Loading artwork...</div>
            ) : artwork?.imageId ? (
                <img
                    className={styles.image}
                    src={`/api/artwork/image/${artwork.imageId}`}
                    alt={artwork.title || favourite.title}
                    loading="lazy"
                />
            ) : (
                <div className={styles.imageFallback}>Image unavailable</div>
            )}
            <div className={styles.cardContent}>
                <h2 className={styles.artworkTitle}>
                    <Link href={`/artworks/${favourite.instituteID}`}>
                        {artwork?.title || favourite.title}
                    </Link>
                </h2>
                <p className={styles.metadata}>
                    <strong>Artist:</strong> {artwork?.artist || favourite.artist || "N/A"}
                </p>
                {(artwork?.date || favourite.createdAt) && (
                    <p className={styles.metadata}>
                        <strong>Date:</strong> {artwork?.date || formatDate(favourite.createdAt)}
                    </p>
                )}
                {artwork?.classification && (
                    <p className={styles.metadata}>
                        <strong>Type:</strong> {artwork.classification}
                    </p>
                )}
                <Link className={styles.editLink} href={`/artworks/edit/${favourite.instituteID}`}>
                    Edit notes
                </Link>
            </div>
        </li>
    );
}

function ArtworksList({favourites}) {
    return (
        <ul className={styles.favouritesList}>
            {favourites.map((artwork) => (
                <FavouriteCard favourite={artwork} key={artwork.id} />
            ))}

        </ul>
    );
}

// Routed by /artworks
export default function FavouritesSearch() {
    const [search, setSearch] = useState('');
    const [searchBy, setSearchBy] = useState(search);
    const [favourites, setFavourites] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    
    const defaultSort = {
        title: false,
        artist: false,
        createdAt: false,
    };
    const [sort, setSort] = useState(defaultSort);
    const [descending, setDescending] = useState(false);

    useEffect( () => {
        async function loadFavs() {
            setMessage('');
            setLoading(true);

            // Define sorted
            let sorted;
            if (sort.artist) {
                sorted = 'artist';
            } else if (sort.title) {
                sorted = 'title';
            } else if (sort.createdAt) {
                sorted = 'createdAt';
            }
            if (sorted && descending) {
                sorted = '-' + sorted;
            }

            try {
                // Load favourites
                const params = new URLSearchParams();

                if (searchBy) {
                    params.set("search", searchBy);

                }
                if (sorted) {
                    params.set("sort", sorted);
                }

                const response = await fetch(`/api/favourites?${params.toString()}`, {
                    credentials: "include",
                    cache: "no-store",
                });

                const body = await response.json().catch(() => ({}));

                if (!response.ok) {
                    throw new Error(body.error?.message || "Could not load favourites.");
                }

                const loadedFavourites = body.data;

                if (loadedFavourites.length > 0) {
                    setFavourites(loadedFavourites);
                } else {
                    setFavourites(null);
                }
            } catch (error) {
                setFavourites(null);
                setMessage(error.message || "Failed to load favourites. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadFavs();
    }, [searchBy, sort.artist, sort.title, sort.createdAt, descending]);
    
    
    const handleChange = (e) => {
        const n = e.target;
        setSearch(n.value);
    }
    const handleSearch = async (newSearch) => {
        setSearchBy(newSearch);
    }


    const handleSortChange = (e, key) => {
        const value = e.target.checked;
        if (key == 'title') {
            setSort({...defaultSort, title: value});
        } else if (key == 'artist') {
            setSort({...defaultSort, artist: value});
        } else if (key == 'createdAt') {
            setSort({...defaultSort, createdAt: value});
        }
    }

    return (
        <>
        <div className={styles.controls}>
            <div className={styles.search}>
                <input
                    value={search}
                    onChange={handleChange}
                />
                <button
                    onClick={() => {
                        handleSearch(search);
                    }}
                >Search</button>
            </div>

            <div className={styles.sort}>
                <span className={styles.sortTitle}>Sorting Options:</span>
                <label htmlFor="title">
                    <input
                        id="title"
                        type='checkbox'
                        checked={sort.title}
                        onChange={(e) => handleSortChange(e, 'title')}
                    /> Title </label>
                <label htmlFor="artist">
                    <input
                        id="artist"
                        type='checkbox'
                        checked={sort.artist}
                        onChange={(e) => handleSortChange(e, 'artist')}
                    /> Artist </label>
                <label htmlFor="createdAt">
                    <input
                        id="createdAt"
                        type='checkbox'
                        checked={sort.createdAt}
                        onChange={(e) => handleSortChange(e, 'createdAt')}
                    /> Fave date </label>
                <button
                    onClick={() => {
                        setDescending(!descending);
                    }}
                >{descending ? 'Descending' : 'Ascending'}</button>
            </div>
        </div>

        {loading ? (
            <div className="statusState" role="status" aria-live="polite">
                <strong>Loading favourites...</strong>
            </div>
        ) : message ? (
            <div className="statusState statusStateError" role="alert">
                <strong>Couldn’t load favourites</strong>
                <span>{message}</span>
            </div>
        ) : !favourites || favourites.length === 0 ? (
            <div className="statusState" role="status">
                <strong>No items yet</strong>
                <span>You haven’t added any favourites.</span>
            </div>
        ) : (
            <ArtworksList favourites={favourites}/>
        )}
        </>
    );
}
