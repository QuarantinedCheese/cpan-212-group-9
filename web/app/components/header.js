"use client"

import { useEffect, useState } from "react";
import styles from './header.module.css';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCurrentUser, logoutUser } from "../lib/users";

export default function PageHeader() {

    const router = useRouter();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [theme, setTheme] = useState("dark");

    useEffect(() => {
        const savedTheme = localStorage.getItem("art-browser-theme");
        const initialTheme = savedTheme === "light" ? "light" : "dark";
        document.documentElement.dataset.theme = initialTheme;

        const frame = window.requestAnimationFrame(() => {
            setTheme(initialTheme);
        });

        return () => window.cancelAnimationFrame(frame);
    }, []);

    function handleThemeToggle() {
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        document.documentElement.dataset.theme = nextTheme;
        localStorage.setItem("art-browser-theme", nextTheme);
    }

    useEffect(() => {
        async function checkUser() {
            try {
                const currentUser = await getCurrentUser();
                setUser(currentUser);
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }


        checkUser();
    }, []);

    async function handleLogout() {
        try {
            await logoutUser();
            setUser(null);
            router.push("/login");
            router.refresh();
        } catch (error) {
            console.error("Logout failed:", error.message);
        }
    }

    
    return (
        <header className={styles.header}>
            <h1>Art Browser</h1>
            <nav className={styles.nav}>
                <Link href="/"><h2> Home </h2></Link>
                <Link href="/artworks"><h2> Browse </h2></Link>
                <Link href="/favourites"><h2> Favourites </h2></Link>
            </nav>
            <div className={styles.headerActions}>
            <div className={styles.authActions}>
                {!loading && (
                    user ? (
                        <>
                        <span>Welcome, {user.username}</span>
                        <button
                            className={styles.authButton}
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>

                ) : (
                <Link href="/login" className={styles.authButton}>Login</Link>
                )
            )}
            </div>
            <label className={styles.themeControl}>
                <span className={styles.themeLabel}>
                    {theme === "dark" ? "Dark" : "Light"}
                </span>
                <input
                    className={styles.themeInput}
                    type="checkbox"
                    checked={theme === "light"}
                    onChange={handleThemeToggle}
                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                />
                <span className={styles.themeTrack} aria-hidden="true">
                    <span className={styles.themeThumb}>
                        {theme === "dark" ? "☾" : "☀"}
                    </span>
                </span>
            </label>
        </div>
    </header>
    );
}