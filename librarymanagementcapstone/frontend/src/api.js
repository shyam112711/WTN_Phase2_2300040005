
const BASE = {
    auth: 'http://localhost:8081/api/auth',
    users: 'http://localhost:8082/api/users',
    books: 'http://localhost:8083/api/books',
    issues: 'http://localhost:8084/api/issues',
    fines: 'http://localhost:8085/api/fines',
    reservations: 'http://localhost:8086/api/reservations'
};

async function request(url, options = {}) {
    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...(options.headers || {})
            }
        });

        const text = await response.text();
        let data = null;

        if (text) {
            try {
                data = JSON.parse(text);
            } catch {
                data = { message: text };
            }
        }

        if (!response.ok) {
            let errorMessage =
                data?.message || data?.detail || data?.error;

            if (
                response.status === 401 &&
                url.includes('/api/auth/login')
            ) {
                errorMessage =
                    'Invalid email or password. Please check your credentials and try again.';
            }

            throw new Error(
                errorMessage || `Request failed: ${response.status}`
            );
        }

        return data;
    } catch (error) {
        console.error('API Error:', url, error);
        throw error;
    }
}

export const api = {
    register: (body) =>
        request(`${BASE.auth}/register`, {
            method: 'POST',
            body: JSON.stringify(body)
        }),

    login: (body) =>
        request(`${BASE.auth}/login`, {
            method: 'POST',
            body: JSON.stringify(body)
        }),

    books: (q = '') =>
        request(`${BASE.books}?q=${encodeURIComponent(q)}`),

    addBook: (body) =>
        request(BASE.books, {
            method: 'POST',
            body: JSON.stringify(body)
        }),

    deleteBook: (id) =>
        request(`${BASE.books}/${id}`, {
            method: 'DELETE'
        }),

    issues: (userId) =>
        request(
            userId
                ? `${BASE.issues}?userId=${userId}`
                : BASE.issues
        ),

    issueBook: (body) =>
        request(BASE.issues, {
            method: 'POST',
            body: JSON.stringify(body)
        }),

    returnBook: (id) =>
        request(`${BASE.issues}/${id}/return`, {
            method: 'POST'
        }),

    approveIssue: (id) =>
        request(`${BASE.issues}/${id}/approve`, {
            method: 'POST'
        }),

    rejectIssue: (id) =>
        request(`${BASE.issues}/${id}/reject`, {
            method: 'POST'
        }),

    approveReturn: (id) =>
        request(`${BASE.issues}/${id}/approve-return`, {
            method: 'POST'
        }),

    reservations: () =>
        request(BASE.reservations),

    reserve: (body) =>
        request(BASE.reservations, {
            method: 'POST',
            body: JSON.stringify(body)
        }),

    users: () =>
        request(BASE.users)
};
