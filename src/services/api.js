
export const API_URL = import.meta.env.VITE_API_URL;

export async function authFetch(endpoints, options = {}) {
    const token = localStorage.getItem("token");

    const headers = {
        ...options.headers
    }

    if (token)
        headers["Authorization"] = `Bearer ${token}`;

    const response = await fetch(endpoints, {
        ...options,
        headers: headers
    });

    return response;
}