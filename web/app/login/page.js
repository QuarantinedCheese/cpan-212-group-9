import PageHeader from "@/app/components/header";
import LoginForm from "../components/login-form";
import styles from "./login-page.module.css";

// TODO: Allow the user to login using this page.
// Once logged in, route to home page.
// Replace the 'login' link in header with the username.
// Omit Password for simplicity

// TODO: allow the user to create a new account through here as well
// Or another page

export const metadata={
    title: 'Login'
};

// Routed by /Login
export default function LoginPage() {
    return(
        <>
        <PageHeader></PageHeader>
        <main className={styles.page}>
            <LoginForm></LoginForm>
        </main>
        </>
    );
}