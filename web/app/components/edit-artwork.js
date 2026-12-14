"use client";

import { useState } from "react";
import styles from "./edit-artwork.module.css";

export default function ArtworkEdit({artwork, handleSave}) {
    const [notes, setNotes] = useState(artwork.notes);
    const [status, setStatus] = useState("No changes yet");

    const wordCount = notes.trim()
        ? notes.trim().split(/\s+/).length
        : 0;

    const handleChange = (e) => {
        const n = e.target;
        setNotes(n.value);
        setStatus("Changes not saved");
    }

    async function handleSaveNotes() {
        setStatus("Saving...");
        try {
            await handleSave(notes);
            setStatus("Changes saved!");
        } catch (error) {
            setStatus(error.message || "Could not save changes");
        }
    }

    return (
        <>
        <textarea
            value={notes}
            onChange={handleChange}
            maxLength={2000}
        ></textarea>
        <button
            onClick={handleSaveNotes}
        >Save</button>
        <p className={styles.wordCount}>Word count: {wordCount}</p>
        <p role="status">{status}</p>
        </>
    )
}