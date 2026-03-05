import { ITunesAlbum } from "@/lib/types";

export function AlbumPreview({ album }: { album: ITunesAlbum }) {
    return (
        <div className="flex items-center gap-4 border border-[#0002] shadow-md px-8 py-2 rounded-lg">
            <img src={album.artworkUrl100} alt={album.collectionName} />
            <div className="flex flex-col items-start">
                <h2 className="text-xl font-bold">{album.collectionName}</h2>
                <p>{album.artistName}</p>
            </div>
        </div>
    );
}
