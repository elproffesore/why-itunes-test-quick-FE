export function AlbumSearchbar({ inputChangeHandler }: { inputChangeHandler: (event: React.ChangeEvent<HTMLInputElement>) => void }) {
    return (
        <input
            className="border border-[#0001] rounded-full shadow-md px-4 py-2 text-xl w-full md:w-[40vw] focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
            placeholder="Find your new favorite album ..."
            type="text"
            onChange={inputChangeHandler}
        />
    );
}
