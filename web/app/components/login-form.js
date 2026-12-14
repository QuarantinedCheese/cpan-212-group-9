"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./login-form.module.css";
import { getUsers, registerUser, loginUser } from "../lib/users";


// TODO: IN M5, WE WILL NEED AUTHENTICATION HERE
// LOGINS VIA THIS PAGE WILL NOT YET BE AUTHENTICATED OR PERSISTENT

export default function LoginForm() {
    const router = useRouter();

    const [message, setMessage] = useState(" ");
    const [createAcct, setCreating] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        email: "",
    });


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };


    async function handleSubmit(e) {
        e.preventDefault();
        setMessage("");
        
        if (!formData.email || !formData.password) {
            setMessage("Please enter email and password.");
            return;
        }
        // LOGGING IN
        if (createAcct && !formData.username) {
            setMessage("Username must be provided.");
            return;
        }

        if (createAcct && formData.password.length < 8) {
            setMessage("Password must be at least 8 characters.");
            return;
        }
            try {
                setLoading(true);

                if (createAcct) {
                    await registerUser(formData);
                    setMessage("Account created successfully!");
                } else {
                    await loginUser({
                        email: formData.email,
                        password: formData.password,
                    });
                }

                router.push("/");
                router.refresh();

            } catch (error) {
                setMessage(error.message);
            } finally {
                setLoading(false);
            }
        }

        return (
            <form className={styles.form} onSubmit={handleSubmit}>
                <h3>{createAcct ? "Creating Account" : "Logging in"}</h3>

                {createAcct && (
                    <>
                    <label htmlFor="username">Username:</label>
                    <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    />
                    </>
                )}
                
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            
                <label htmlFor="password">Password:</label>
                    <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    />

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Please wait..."
                            : createAcct
                                ? "Create Account"
                                : "Login"}
                    </button>

                    {message && <p role="alert">{message}</p>}

                    <p>
                        {createAcct
                        ? "Already have an account?"
                        : "No account yet?"}
                    </p>
                    
                    <button
                        type="button"
                        onClick={() => {
                            setCreating(!createAcct);
                            setMessage("");
                        }}
                    >

                        {createAcct ? "Return to login" : "Create account"}
                    </button>
            </form>
        );
    }
                