export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("query") || ""
    
    const response = await fetch(`https://itunes.apple.com/search?media=music&entity=musicArtist,album,song&term=${encodeURIComponent(query)}`)
    const responseJSON = await response.json() 
    return Response.json(responseJSON)
}