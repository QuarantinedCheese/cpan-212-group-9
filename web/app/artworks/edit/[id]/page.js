import PageHeader from "@/app/components/header";
import ArtworkEdit from "@/app/components/edit-artwork";
import { notFound, redirect } from "next/navigation";
import { getArtworkById } from "@/app/lib/artworks";
import { VerifyFavourite, patchFavouriteNotes } from "@/app/lib/favourites";
import { cookies } from "next/headers";


export const instant = false;


export default async function editPage({params}) {
    const {id} = await params;
    // Get artwork here:
    const artwork = await getArtworkById(id);
    if (!artwork){
        notFound();
    }

    const cookieStore = await cookies();
    const cookieHeader = cookieStore
    .getAll()
    .map(cookie => `${cookie.name}=${cookie.value}`)
    .join("; ");
    // Find the fav'd version of the piece
    let faved;
    try {
        faved = await VerifyFavourite(artwork, cookieHeader);
    } catch (error) {
        if (error.message === "Log in to do this") {
            redirect("/login");
        }

        throw error;
    }
    if (!faved){
        notFound();
    }

    const handleSave = async (notes) => {
        "use server";
        // TODO: call a fetch function that updates saved notes
        const cookieStore = await cookies();
        const cookieHeader = cookieStore
        .getAll()
        .map(cookie => `${cookie.name}=${cookie.value}`)
        .join("; ");

        await patchFavouriteNotes({params: {notes, id: faved.id,}, cookieHeader,});
    };

    return (
        <article>
            <PageHeader />
            <h2>Artwork</h2>
            <h1>{artwork.title}</h1>
            <p>{artwork.shortDescription}</p>
            <p>Artist: {artwork.artist}</p>
            <p>Date: {artwork.date}</p>
            <p>Location: {artwork.creationLocation}</p>
            
            <ArtworkEdit artwork={faved} handleSave={handleSave}/>
        </article>
    );
}