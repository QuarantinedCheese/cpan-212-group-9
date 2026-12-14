// Get the API
let API_ORIGIN = process.env.API_ORIGIN;
if (!API_ORIGIN) {
    API_ORIGIN = 'http://localhost:4000';
}

// Loads a set of artworks from the API
export async function getArtworks(query = "", page = 1) {
    // cache

    const url = new URL(API_ORIGIN + '/api/artwork');
    if (query) {
        url.searchParams.set("q", query);
    }
    url.searchParams.set("page", String(page));

    const res = await fetch(url, { cache: 'no-store' });

    if (!res.ok) {
        throw new Error('The API answered ' + res.status + ' when loading artworks.');
    }

    const body = await res.json();
    return {
        artworks: body.data,
        pagination: body.pagination
    };
} // end get artworks


// Loads one randomly selected artwork from the API
export async function getRandomArtwork() {
    const res = await fetch(API_ORIGIN + '/api/artwork/random', { cache: 'no-store' });

    if (!res.ok) {
        throw new Error('The API answered ' + res.status + ' when loading a random artwork.');
    }

    const body = await res.json();
    return body.data;
}


// Loads one artwork
export async function getArtworkById(id) {
    const res = await fetch(API_ORIGIN + '/api/artwork/' + id, { cache: 'no-store' });

    if (res.status === 404) {
        return null;
    }

    if (!res.ok) {
        throw new Error('The API answered ' + res.status + ' when loading event' + id);
    }

    const body = await res.json();
    return body.data;
} // end get artworks w/ ID