// CyberCyclopedia Authentication
// Supabase authentication module

import { createClient } from
"https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

import {
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
} from "./supabase-config.js";

// Initialize Supabase
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// USER SIGNUP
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


// USER LOGIN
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


// USER LOGOUT
export async function logoutUser() {

    const { error } = await supabase.auth.signOut();

    if (error) {
        throw error;
    }

    return true;
}


// GET CURRENT USER
export async function getCurrentUser() {

    const { data, error } = await supabase.auth.getUser();

    if (error) {
        throw error;
    }

    return data.user;
}


// PASSWORD RECOVERY
export async function forgotPassword(email) {

    const { data, error } = await supabase.auth.resetPasswordForEmail(
        email,
        {
            redirectTo: window.location.origin +
            "/cybercyclopedia/reset-password.html"
        }
    );

    if (error) {
        throw error;
    }

    return data;
}


// UPDATE PASSWORD
export async function updatePassword(newPassword) {

    const { data, error } = await supabase.auth.updateUser({
        password: newPassword
    });

    if (error) {
        throw error;
    }

    return data;
}


// AUTHENTICATION STATE
export function listenToAuthChanges(callback) {

    return supabase.auth.onAuthStateChange(
        (event, session) => {
            callback(event, session);
        }
    );
}
