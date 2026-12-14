import { HttpError } from '../utils/http-error.js';

// Inmemory cache 5min expiry 
const internalMemory = new Map();
const CACHE = 5 * 60 * 1000;

function getCached(key) {
    if (!internalMemory.has(key)) return null;
    const cached = internalMemory.get(key);
    if (Date.now() > cached.expiry) {
        internalMemory.delete(key);
        return null;
    }
    console.log('cache hit');
    return cached.data;
}

function setCache(key, data) {
    internalMemory.set(key, {
        data,
        expiry: Date.now() + CACHE
    });
}

const API_BASE = 'https://api.artic.edu/api/v1';
const FALLBACK_IIIF_URL = 'https://www.artic.edu/iiif/2';

//needed to not be blocked by API
const HEADERS = {
    'User-Agent': 'ArtGalleryClassProject/1.0',
    'AIC-User-Agent': 'ArtGalleryClassProject/1.0',
    'Accept': 'application/json'
};

const IMAGE_HEADERS = {
    'User-Agent': HEADERS['User-Agent'],
    'AIC-User-Agent': HEADERS['AIC-User-Agent'],
    'Accept': 'image/*'
};

const FIELDS = [
    'id',
    'title',
    'alt_titles',
    'date_display',
    'artist_display',
    'place_of_origin',
    'medium_display',
    'dimensions',
    'department_title',
    'credit_line',
    'classification_title',
    'thumbnail',
    'image_id'
].join(',');

const ARTWORKS_PER_PAGE = 16;

function toArtwork(item, iiifUrl = FALLBACK_IIIF_URL) {
    return {
        id: String(item.id),
        title: item.title,
        altTitles: item.alt_titles || [],
        date: item.date_display,
        artist: item.artist_display,
        creationLocation: item.place_of_origin,
        shortDescription: item.thumbnail?.alt_text || '',
        medium: item.medium_display || '',
        dimensions: item.dimensions || '',
        department: item.department_title || '',
        creditLine: item.credit_line || '',
        classification: item.classification_title || '',
        imageId: item.image_id || null,
        imageUrl: item.image_id
            ? `${iiifUrl}/${item.image_id}/full/843,/0/default.jpg`
            : null
    };
}

export async function fetchExternalImage(imageId) {
    try {
        const res = await fetch(
            `${FALLBACK_IIIF_URL}/${encodeURIComponent(imageId)}/full/843,/0/default.jpg`,
            { headers: IMAGE_HEADERS, signal: AbortSignal.timeout(10000) }
        );
        if (!res.ok) {
            if (res.status === 404) {
                throw new HttpError(404, 'Artwork image not found.');
            }
            console.error('AIC image error', res.status);
            throw new HttpError(502, 'Image service unavailable.');
        }

        const contentType = res.headers.get('content-type');
        if (!contentType?.startsWith('image/')) {
            throw new HttpError(502, 'Image service returned an invalid response.');
        }

        return {
            bytes: Buffer.from(await res.arrayBuffer()),
            contentType
        };
    } catch (err) {
        if (err.name === 'AbortError' || err.name === 'TimeoutError') {
            throw new HttpError(504, 'Gateway Timeout');
        }
        if (err instanceof HttpError) throw err;
        console.error('fetchExternalImage failed:', err);
        throw new HttpError(502, 'Image service unavailable.');
    }
}

export async function fetchExternalList(page = 1) {
    const key = `artwork_list_page_${page}`;
    const cached = getCached(key);
    if (cached) return cached;

    try {
        const res = await fetch(
            `${API_BASE}/artworks?fields=${FIELDS}&limit=${ARTWORKS_PER_PAGE}&page=${page}`,
            { headers: HEADERS, signal: AbortSignal.timeout(5000) }
        );
        if (!res.ok) {
            const body = await res.text();
            console.error('AIC artwork list error', res.status, body.slice(0, 300));
            throw new HttpError(502, 'Artwork service unavailable.');
        }

        const json = await res.json();
        const iiifUrl = json.config?.iiif_url || FALLBACK_IIIF_URL;
        const results = json.data.map((item) => toArtwork(item, iiifUrl));
        setCache(key, results);
        return results;
    } catch (err) {
        if (err.name === 'AbortError' || err.name === 'TimeoutError') {
            throw new HttpError(504, 'Gateway Timeout');
        }
        if (err instanceof HttpError) throw err;
        console.error('fetchExternalList failed:', err);
        throw new HttpError(502, 'Artwork service unavailable.');
    }
}

export async function fetchExternalRandom() {
    const key = 'artwork_random_seed';
    const cached = getCached(key);
    let total;

    if (cached) {
        total = cached;
    } else {
        try {
            const res = await fetch(
                `${API_BASE}/artworks?fields=id,image_id&limit=1&page=1`,
                { headers: HEADERS, signal: AbortSignal.timeout(5000) }
            );
            if (!res.ok) {
                throw new HttpError(502, 'Artwork service unavailable.');
            }

            const json = await res.json();
            total = json.pagination?.total;
            if (!Number.isSafeInteger(total) || total < 1) {
                throw new HttpError(502, 'Artwork service returned invalid pagination.');
            }
            setCache(key, total);
        } catch (err) {
            if (err.name === 'AbortError' || err.name === 'TimeoutError') {
                throw new HttpError(504, 'Gateway Timeout');
            }
            if (err instanceof HttpError) throw err;
            console.error('fetchExternalRandom seed failed:', err);
            throw new HttpError(502, 'Artwork service unavailable.');
        }
    }

    for (let attempt = 0; attempt < 5; attempt += 1) {
        const offset = Math.floor(Math.random() * total);
        const page = Math.floor(offset / ARTWORKS_PER_PAGE) + 1;
        const index = offset % ARTWORKS_PER_PAGE;
        const artworks = await fetchExternalList(page);
        const artwork = artworks[index];

        if (artwork?.imageId) {
            return artwork;
        }
    }

    throw new HttpError(404, 'No artwork with an image was found.');
}

export async function fetchExternalSearch(query, page = 1) {
    const key = `search_${query.toLowerCase()}_page_${page}`;
    const cached = getCached(key);
    if (cached) return cached;
    try {
        const res = await fetch(
            `${API_BASE}/artworks/search?q=${encodeURIComponent(query)}&fields=${FIELDS}&limit=${ARTWORKS_PER_PAGE}&page=${page}`,
            { headers: HEADERS, signal: AbortSignal.timeout(5000) }
        );
        if (!res.ok) {
            const body = await res.text();
            console.error('AIC search error', res.status, body.slice(0, 300));
            throw new HttpError(502, 'Bad Gateway');
        }
        const json = await res.json();
        const iiifUrl = json.config?.iiif_url || FALLBACK_IIIF_URL;
        const results = json.data.map((item) => toArtwork(item, iiifUrl));
        setCache(key, results);
        return results;
    } catch (err) {
        if (err.name === 'AbortError' || err.name === 'TimeoutError') {
            throw new HttpError(504, 'Gateway Timeout');
        }
        if (err instanceof HttpError) throw err;
        console.error('fetchExternalSearch failed:', err);
        throw new HttpError(502, 'Bad Gateway');
    }
}

export async function fetchExternalById(id) {
    const key = `id_${id}`;
    const cached = getCached(key);
    if (cached) return cached;
    try {
        const res = await fetch(
            `${API_BASE}/artworks/${encodeURIComponent(id)}?fields=${FIELDS}`,
            { headers: HEADERS, signal: AbortSignal.timeout(5000) }
        );
        if (res.status === 404) {
            throw new HttpError(404, 'Artwork not found.');
        }
        if (!res.ok) {
            const body = await res.text();
            console.error('AIC by-id error', res.status, body.slice(0, 300));
            throw new HttpError(502, 'Bad Gateway');
        }
        const json = await res.json();
        const iiifUrl = json.config?.iiif_url || FALLBACK_IIIF_URL;
        const artwork = toArtwork(json.data, iiifUrl);

        setCache(key, artwork);
        return artwork;
    } catch (err) {
        if (err.name === 'AbortError' || err.name === 'TimeoutError') {
            throw new HttpError(504, 'Gateway Timeout');
        }
        if (err instanceof HttpError) throw err;
        console.error('fetchExternalById failed:', err);
        throw new HttpError(502, 'Bad Gateway');
    }
}

export function addToInternalMemory(key, value) {
    setCache(key, value);
}

export function updateInternalMemory(key, value) {
    if (internalMemory.has(key)) {
        setCache(key, value);
    }
}

export function deleteFromInternalMemory(key) {
    internalMemory.delete(key);
}