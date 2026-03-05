
export function AlbumSearchbar({inputChangeHandler}: {inputChangeHandler: (event: React.ChangeEvent<HTMLInputElement>) => void}) {
    return (
        <div>
            <input className="border border-[#0001] rounded-full shadow-md px-4 py-2 text-xl" placeholder="Your favorite album..." type="text" onChange={inputChangeHandler} />
        </div>
    )
}