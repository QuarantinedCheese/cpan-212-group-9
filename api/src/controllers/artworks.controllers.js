import { fetchExternalSearch, fetchExternalList, fetchExternalById, fetchExternalImage, fetchExternalRandom } from '../data/artwork.js';
import { HttpError } from '../utils/http-error.js';

const IMAGE_ID_PATTERN = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const ARTWORKS_PER_PAGE = 16;

export async function getRandomArtwork(req, res, next) {
    try {
        const artwork = await fetchExternalRandom();
        return res.json({ data: artwork });
    } catch (err) {
        next(err);
    }
}

export async function listArtworks(req, res, next) {
    try {
        const { q, page: pageQuery } = req.query;
        if (q !== undefined && typeof q !== 'string') {
            throw new HttpError(400, 'Invalid query', { q: 'Send q only once' });
        }
        if (pageQuery !== undefined && typeof pageQuery !== 'string') {
            throw new HttpError(400, 'Invalid page', { page: 'Send page only once' });
        }

        const page = pageQuery === undefined ? 1 : Number(pageQuery);
        if (!Number.isSafeInteger(page) || page < 1) {
            throw new HttpError(400, 'Invalid page', { page: 'Page must be a positive whole number.' });
        }

        const results = q
            ? await fetchExternalSearch(q, page)
            : await fetchExternalList(page);
        return res.json({
            data: results,
            pagination: {
                currentPage: page,
                pageSize: ARTWORKS_PER_PAGE,
                hasNextPage: results.length === ARTWORKS_PER_PAGE
            }
        });
    } catch (err) {
        next(err);
    }
}

export async function getArtworkImage(req, res, next) {
    try {
        const { imageId } = req.params;
        if (!IMAGE_ID_PATTERN.test(imageId)) {
            throw new HttpError(400, 'Invalid artwork image ID.');
        }

        const image = await fetchExternalImage(imageId);
        res.set('Content-Type', image.contentType);
        res.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
        return res.send(image.bytes);
    } catch (err) {
        next(err);
    }
}

export async function getArtwork(req, res, next) {
    try {
        const artwork = await fetchExternalById(req.params.id);
        return res.json({ data: artwork });
    } catch (err) {
        next(err);
    }
}

export async function searchArtworks(req, res, next) {
    try {
        const query = req.query.q;
        if (!query) {
            return res.json(await fetchExternalList());
        }
        const results = await fetchExternalSearch(query);
        res.json(results);
    } catch (err) {
        next(err);
    }
}