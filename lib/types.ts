// Here be type definitions
export type ITunesAPIResponse = {
    resultCount: number;
    results: ITunesAlbum[];
};
export type ITunesAlbum = {
    wrapperType: string;
    kind: string;
    artistId: number;
    collectionId: number;
    trackId: number;
    artistName: string;
    collectionName: string;
    trackName: string;
    collectionCensoredName: string;
    trackCensoredName: string;
    artistViewUrl: string;
    collectionViewUrl: string;
    trackViewUrl: string;
    previewUrl: string;
    artworkUrl30: string;
    artworkUrl60: string;
    artworkUrl100: string;
    collectionPrice: number;
    trackPrice: number;
    releaseDate: string;
    collectionExplicitness: string;
    trackExplicitness: string;
    discCount: number;
    discNumber: number;
    trackCount: number;
    trackNumber: number;
    trackTimeMillis: number;
    country: string;
    currency: string;
    primaryGenreName: string;
    isStreamable: boolean;
};
export type ITunesAPIFetchStatus<T> =
    | { status: "idle" }
    | { status: "searching" }
    | { status: "success"; result: ITunesAPIResponse }
    | { status: "error"; error: string };
