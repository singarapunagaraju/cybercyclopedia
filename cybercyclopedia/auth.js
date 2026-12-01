```javascript
// ==========================================
// CYBERCYCLOPEDIA AUTHENTICATION
// Supabase authentication module
// ==========================================

import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

import {
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
} from "./supabase-config.js";


// ==========================================
// INITIALIZE SUPABASE
// ==========================================

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// ==========================================
// 1. USER SIGNUP
// ==========================================

export async function signUpUser(email, password) {

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password
    });

    if (error) {
        throw error;
    }

    return data;
}


// ==========================================
// 2. USER LOGIN
// ==========================================

export async function loginUser(email, password) {

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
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
        throw error;
    }

    return true;
}


// ==========================================
// 5. GET CURRENT USER
// ==========================================

export async function getCurrentUser() {

    const { data, error } =
        await supabase.auth.getUser();

    if (error) {
        throw error;
    }

    return data.user;
}


// ==========================================
// 6. PASSWORD RECOVERY
// ==========================================

export async function forgotPassword(email) {

    const { data, error } =
        await supabase.auth.resetPasswordForEmail(
            email,
            {
                redirectTo:
                    window.location.origin +
                    "/cybercyclopedia/reset-password.html"
            }
        );

    if (error) {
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
        throw error;
    }

    return data;
}


// ==========================================
// 8. AUTHENTICATION STATE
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

        window.location.href =
            "/cybercyclopedia/login.html";

        return null;
    }

    return data.session.user;
}
```
