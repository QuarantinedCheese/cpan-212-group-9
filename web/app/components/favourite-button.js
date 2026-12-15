"use client";

import { useEffect, useState } from "react";
import styles from "./favourite-button.module.css";
import Link from "next/link";


export default function FavouriteButton({ artwork }) {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [favourite, setFavourite] = useState(null);
    const [authRequired, setAuthRequired] = useState(false);

    useEffect(() => {
        async function checkFavourite() {
            try {
                const response = await fetch("/api/favourites", {
                    credentials: "include",
                    cache: "no-store",
                });

                const body = await response.json().catch(() => ({}));

                if (!response.ok) {
                    throw new Error(body.error?.message || "Could not load favourites.");
                }

                const savedFavourite = body.data.find(
                    (item) => item.instituteID === artwork.id
                );


                
                setFavourite(savedFavourite || null);
                setMessage("");

            } catch (error) {
                if (error.message === "Log in to do this") {
                    setAuthRequired(true);
                    setMessage("Please log in to add favourites.");
                } else {
                    setMessage(error.message);
                }
                    setFavourite(null);
            
            } finally {
                setLoading(false);
            }
        }

        checkFavourite();
    }, [artwork.id]);
    
    async function handleFavourite() {
        setLoading(true);
        setMessage("");

        try {
            // console.log("Artwork ID: ", artwork.id);
            // console.log("Artwork:", artwork);
            if (favourite) {
            
                const response = await fetch(`/api/favourites/${favourite.id}`, {
                    method: "DELETE",
                    credentials: "include", }
                );

                if (!response.ok) {
                    const result = await response.json().catch(() => ({}));
                    throw new Error(result.error?.message || "Could not remove favourite.");
                }

                setFavourite(null);
                setMessage("Removed from Favourites!");
            } else {
                const res = await fetch("/api/favourites", {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json",},

                    body: JSON.stringify({
                        instituteID: artwork.id,
                        title: artwork.title,
                        artist: artwork.artist,
                        notes: "",

                    }),
                
                });

                const result = await res.json();

                if (!res.ok) {
                    const details = result.error?.details;

                    if (details) {
                        throw new Error(Object.values(details).join(" "));
                    }
                    throw new Error(
                        result.error?.message || "Could not add to Favourites.");
                }

                setFavourite(result.data);
                setMessage("Added to favourites!");
            }
        } catch (error) {
            if (error.message === "Log in to do this") {
                setAuthRequired(true);
                setMessage("Please log in to manage your favourites.");
            } else {
            setMessage(error.message);
            }
        } finally {
            setLoading(false);
        }
    }
    return (
        authRequired ? (
            <div className={styles.container}>
                <p>Please log in to manage your favourites.</p>
                <Link href="/login">Login</Link>
            </div>
    ) : (
        <div className={styles.container}>
            <button
            className={styles.button}
            onClick={handleFavourite}
            disabled={loading}
            >

            {loading ? "Loading..." : favourite ? "Remove from Favourites" : "Add to Favourites"}

            </button>
            <p className={styles.message}>{message}</p>

            {favourite && ( <Link href={`/artworks/edit/${artwork.id}`}>Edit Notes</Link>
         )}
    </div>
    )
);
}