import { ITunesAlbum } from "@/lib/types";

export function AlbumPreview({ album }: { album: ITunesAlbum }) {
    return (
        <div className="grid grid-cols-[auto_1fr] gap-4 min-h-[100px] border border-[#0001] rounded-lg shadow-md">
            <img className="object-cover w-40 h-40" src={album.artworkUrl100} alt={album.collectionName} />
            <div className="flex flex-col items-start py-4 pl-2 pr-3 h-full">
                <h2 className="text-md font-bold">{album.collectionName}</h2>
                <p>{album.artistName}</p>
                <p className="self-end">{album.collectionPrice}$</p>
            </div>
        </div>
    );
}
