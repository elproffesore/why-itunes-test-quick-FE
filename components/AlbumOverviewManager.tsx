import { ITunesAlbum, ITunesAPIResponse } from "@/lib/types";
import { AlbumPreview } from "./AlbumPreview";

export async function AlbumOverviewManager() {
    const response = await fetch("https://itunes.apple.com/search?media=music&entity=musicArtist,album,song&term=why");
    const data: ITunesAPIResponse = await response.json();
    const albums: ITunesAlbum[] = data.results;
    console.log(data);
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {albums.map((album) => (
                <AlbumPreview key={album.collectionId} album={album}></AlbumPreview>
            ))}
        </div>
    );
}
