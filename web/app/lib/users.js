let API_ORIGIN = process.env.API_ORIGIN;
if (!API_ORIGIN) {
    API_ORIGIN = 'http://localhost:4000';
}

// Load multiple users, with the option of searching
export async function getUsers({username, search}) {
    // Check if username is being used
    let params = '';
    if (username != undefined) {
        params += `?username=${encodeURIComponent(username)}`;
    }

    // Check if search is being used
    if (search != undefined) {
        params += `${params ? '&' : '?'}search=${encodeURIComponent(search)}`;
    } 

    const res = await fetch(`${API_ORIGIN}/api/users${params}`, {
        cache: 'no-store',
    });

    if (!res.ok) {
        throw new Error('The API answered ' + res.status + ' when loading artworks.');
    }

    const body = await res.json();
    return body.data;
} // end get users

// Load one user
export async function getUserById(id) {
    const res = await fetch (`${API_ORIGIN}'/api/users/${id}`, {
        cache: 'no-store',
    });

    if (res.status === 404)
        return null;
    
    if (!res.ok) {
        throw new Error('The API answered ' + res.status + ' when loading user' + id);
    }
    
    const body = await res.json();
    return body.data;
}


// Create one user
export async function registerUser({ username, email, password }) {
    return authRequest('/api/auth/register', {   
        method: "POST",
        body: JSON.stringify({
            name: username, email, password,
        }),
    });
}

export async function loginUser({ email, password }) {
    return authRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
}

export async function getCurrentUser() {
    return authRequest('/api/auth/me');
}

export async function logoutUser() {
    return authRequest('/api/auth/logout', {
        method: 'POST',
    }, true);
}

async function authRequest(path, options = {}, allowNoContent = false) {
    const res = await fetch(`${API_ORIGIN}${path}`, {
        ...options,
        credentials: 'include',
        cache: 'no-store',
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (allowNoContent && res.status === 204) {
        return null;
    }
    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error(body.error?.message || 'Authentication failed.');
    }
    return body.data;
}