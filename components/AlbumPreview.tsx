import { ITunesAlbum } from "@/lib/types";
import Link from "next/link";

export function AlbumPreview({ album }: { album: ITunesAlbum }) {
    if (album.collectionId == undefined || album.artistId == undefined || album.artworkUrl100 == undefined) return;
    return (
        <Link href={`${album.previewUrl}`}>
            <div className="grid grid-cols-[auto_1fr] gap-4 min-h-[100px] border border-[#0001] rounded-lg shadow-md hover:shadow-lg transition-shadow duration-100 cursor-pointer">
                <img className="object-cover w-40 h-40 rounded-tl-lg rounded-bl-lg" src={album.artworkUrl100} alt={album.collectionName} />
                <div className="flex flex-col items-start py-4 pl-2 pr-3 h-full">
                    <h2 className="text-xl line-clamp-1 font-bold">{album.collectionName}</h2>
                    <p className="line-clamp-1">{album.artistName}</p>
                    <p>{album.trackCount} Tracks</p>
                    <div className="flex-1"></div>
                    {album.collectionPrice && (
                        <p className="self-end">
                            {album.collectionPrice} {album.currency}
                        </p>
                    )}
                </div>
            </div>
        </Link>
    );
}
