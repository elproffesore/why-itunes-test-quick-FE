"use client";
import { useEffect, useState } from "react";
import { ITunesAlbum, ITunesAPIFetchStatus, ITunesAPIResponse } from "../types";

export function useDebouncedAlbums(query: string) {
    const [albumFetchStatus, setAlbumFetchStatus] = useState<ITunesAPIFetchStatus<ITunesAlbum>>({ status: "idle" });
    useEffect(() => {
        if (query == "") return;
        setAlbumFetchStatus({ status: "searching" });
        let cancelled = false;
        const timeout = setTimeout(() => {
            fetch(`http://localhost:3000/api/albums?query=${encodeURIComponent(query)}`)
                .then((response) => response.json())
                .then((json: ITunesAPIResponse) => setAlbumFetchStatus({ status: "success", result: json }))
                .catch((error) => {
                    setAlbumFetchStatus({ status: "error", error });
                });
        }, 300);
        return () => {
            cancelled = true;
            clearTimeout(timeout);
            setAlbumFetchStatus({ status: "idle" });
        };
    }, [query]);
    return albumFetchStatus;
}
