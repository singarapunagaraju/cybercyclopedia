?variant="document" title="CyberCyclopedia Authentication Module" id="83162"
```javascript
// ==========================================
// CYBERCYCLOPEDIA AUTHENTICATION
// Supabase Authentication Module
// Version 2.0
// ==========================================

import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

import {
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
} from "./supabase-config.js";


// ==========================================
// INITIALIZE SUPABASE
// ==========================================

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
        auth: {
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true
        }
    }
);


// ==========================================
// 1. USER REGISTRATION
// ==========================================

export async function signUpUser(email, password) {

    const { data, error } = await supabase.auth.signUp({

        email: email.trim().toLowerCase(),

        password: password,

        options: {
            emailRedirectTo:
                window.location.origin + "/login.html"
        }

    });

    if (error) {
        console.error("Registration error:", error.message);
        throw error;
    }

    return data;
}


// ==========================================
// 2. USER LOGIN
// ==========================================

export async function loginUser(email, password) {

    const { data, error } =
        await supabase.auth.signInWithPassword({

            email: email.trim().toLowerCase(),

            password: password

        });

    if (error) {
        console.error("Login error:", error.message);
        throw error;
    }

    return data;
}


// ==========================================
// 3. GOOGLE LOGIN
// ==========================================

export async function loginWithGoogle() {

    const { data, error } =
        await supabase.auth.signInWithOAuth({

            provider: "google",

            options: {
                redirectTo: window.location.origin
            }

        });

    if (error) {
        console.error("Google login error:", error.message);
        throw error;
    }

    return data;
}


// ==========================================
// 4. USER LOGOUT
// ==========================================

export async function logoutUser() {

    const { error } = await supabase.auth.signOut();

    if (error) {
        console.error("Logout error:", error.message);
        throw error;
    }

    window.location.href = "./login.html";

    return true;
}


// ==========================================
// 5. GET CURRENT USER
// ==========================================

export async function getCurrentUser() {

    const { data, error } =
        await supabase.auth.getSession();

    if (error) {
        throw error;
    }

    return data.session?.user || null;
}


// ==========================================
// 6. PASSWORD RECOVERY
// ==========================================

export async function forgotPassword(email) {

    const { data, error } =
        await supabase.auth.resetPasswordForEmail(
            email.trim().toLowerCase(),
            {
                redirectTo:
                    window.location.origin +
                    "/reset-password.html"
            }
        );

    if (error) {
        console.error("Password recovery error:", error.message);
        throw error;
    }

    return data;
}


// ==========================================
// 7. UPDATE PASSWORD
// ==========================================

export async function updatePassword(newPassword) {

    const { data, error } =
        await supabase.auth.updateUser({

            password: newPassword

        });

    if (error) {
        console.error("Password update error:", error.message);
        throw error;
    }

    return data;
}


// ==========================================
// 8. AUTHENTICATION STATE LISTENER
// ==========================================

export function listenToAuthChanges(callback) {

    return supabase.auth.onAuthStateChange(
        (event, session) => {

            callback(event, session);

        }
    );

}


// ==========================================
// 9. GET CURRENT SESSION
// ==========================================

export async function getCurrentSession() {

    const { data, error } =
        await supabase.auth.getSession();

    if (error) {
        throw error;
    }

    return data.session;
}


// ==========================================
// 10. PROTECT DASHBOARD
// ==========================================

export async function protectDashboard() {

    const { data, error } =
        await supabase.auth.getSession();

    if (error || !data.session) {

        window.location.href = "./login.html";

        return null;

    }

    return data.session.user;
}


// ==========================================
// 11. CHECK AUTHENTICATION
// ==========================================

export async function isAuthenticated() {

    const { data, error } =
        await supabase.auth.getSession();

    if (error) {
        return false;
    }

    return !!data.session;

}


// ==========================================
// AUTHENTICATION MODULE READY
// ==========================================

console.log("CyberCyclopedia Authentication Ready");
```
