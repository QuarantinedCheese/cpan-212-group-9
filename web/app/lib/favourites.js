let API_ORIGIN = process.env.API_ORIGIN;
if (!API_ORIGIN) {
    API_ORIGIN = 'http://localhost:4000';
}

// Returns all of a user's favourites
export async function getUserFavourites(params = {}, cookieHeader) {
    const url = new URL(`${API_ORIGIN}/api/favourites`);

    if (params.search) {
        url.searchParams.set('search', params.search);
    }

    if (params.sort) {
        url.searchParams.set('sort', params.sort);
    }

    if (params.page) {
        url.searchParams.set('page', params.page);
    }

    const res = await fetch(url, {
        credentials: 'include',
        cache: 'no-store',
        headers: cookieHeader ? { Cookie: cookieHeader } : {},
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error(body.error?.message || "Could not load favourites.");
    }

    return body.data;
}

// PATCH a favourite item
export async function patchFavouriteNotes({params, cookieHeader}) {
    const res = await fetch(API_ORIGIN + "/api/favourites/" + params.id, {
        method: "PATCH",
        credentials: 'include',
        headers: { "Content-Type": "application/json",
            ...(cookieHeader ? { Cookie: cookieHeader } : {}),
        },
        body: JSON.stringify({
            notes: params.notes,
        }),
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error(body.error?.message || `Could not patch favourite. ${res.status} was returned when attempting to update with values: ${params.id}, ${params.notes}`);
    }

  
    return body.data;
}

export async function VerifyFavourite(artwork, cookieHeader) {
    const favourites = await getUserFavourites({}, cookieHeader);

    return favourites.find(
        (item) => item.instituteID === artwork.id
    );
}