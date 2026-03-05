"use client";
import { JSX, useState } from "react";
import { AlbumPreview } from "./AlbumPreview";
import { AlbumSearchbar } from "./AlbumSearchbar";
import { useDebouncedAlbums } from "@/lib/hooks/useDebouncedAlbums";
import { ITunesAlbum, ITunesAPIFetchStatus } from "@/lib/types";

export function AlbumOverviewManager() {
    const [searchQuery, setSearchQuery] = useState("");
    const searchResult: ITunesAPIFetchStatus<ITunesAlbum> = useDebouncedAlbums(searchQuery);
    const hasSearched = searchQuery.length > 0;

    function handleSearchInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setSearchQuery(event.target.value);
    }

    let adaptiveContent: JSX.Element = <div></div>;
    switch (searchResult.status) {
        case "idle":
            break;
        case "searching":
            adaptiveContent = (
                <div className="flex justify-center items-center my-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                </div>
            );
            break;
        case "error":
            adaptiveContent = <div>Error: {searchResult.error}</div>;
            break;
        case "success":
            adaptiveContent = (
                <div className="flex flex-col items-center gap-4">
                    <h2 className="text-2xl">
                        Found {searchResult.result.resultCount} Albums for "<i>{searchQuery}</i>"
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[...new Set(searchResult.result.results.map((album) => album.collectionId))]
                            .map((collectionId) =>
                                searchResult.result.results.find((album) => album.collectionId === collectionId && album.artistId != undefined),
                            )
                            .filter((album) => album != undefined)
                            .map((album) => (
                                <AlbumPreview key={album.collectionId + album.artistId} album={album}></AlbumPreview>
                            ))}
                    </div>
                </div>
            );
            break;
    }

    return (
        <div className={`flex flex-col items-center transition-all duration-300 ${hasSearched ? "" : "justify-center min-h-[calc(100dvh-4rem)]"}`}>
            <div className={`flex flex-col items-center gap-4 transition-all duration-300 ${hasSearched ? "w-full" : ""}`}>
                <h1 className={`text-4xl text-center font-bold transition-all duration-300 ${hasSearched ? "text-2xl" : ""}`}>
                    Album Discovery Service
                </h1>
                <AlbumSearchbar inputChangeHandler={handleSearchInputChange} />
            </div>
            <div className="mt-8 w-full">{adaptiveContent}</div>
        </div>
    );
}
