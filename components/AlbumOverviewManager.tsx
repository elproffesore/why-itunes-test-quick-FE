"use client";
import { JSX, useState } from "react";
import { AlbumPreview } from "./AlbumPreview";
import { AlbumSearchbar } from "./AlbumSearchbar";
import { useDebouncedAlbums } from "@/lib/hooks/useDebouncedAlbums";
import { ITunesAlbum } from "@/lib/types";

export function AlbumOverviewManager() {
    // const response = await fetch("https://itunes.apple.com/search?media=music&entity=musicArtist,album,song&term=why");
    // const data: ITunesAPIResponse = await response.json();
    // const albums: ITunesAlbum[] = data.results;
    const [searchQuery, setSearchQuery] = useState("");
    const searchResult = useDebouncedAlbums(searchQuery);
    function handleSearchInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setSearchQuery(event.target.value);
    }
    let adaptiveContent: JSX.Element = <div></div>;
    switch (searchResult.status) {
        case "idle":
            adaptiveContent = <p>Find your favorite Albums</p>;
            break;
        case "searching":
            adaptiveContent = <div>Searching...</div>;
            break;
        case "error":
            adaptiveContent = <div>Error: {searchResult.error}</div>;
            break;
        case "success":
            adaptiveContent = (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {searchResult.result.results.map((album, albumIndex) => (
                        <AlbumPreview key={album.collectionId + albumIndex} album={album}></AlbumPreview>
                    ))}
                </div>
            );
            break;
    }
    return (
        <div className="flex flex-col items-center gap-4">
            <div>
                <AlbumSearchbar inputChangeHandler={handleSearchInputChange}></AlbumSearchbar>
            </div>
            {adaptiveContent}
        </div>
    );
}
