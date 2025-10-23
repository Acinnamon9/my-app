import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title");

  if (!title) {
    return NextResponse.json(
      { Response: "False", Error: "Missing movie title" },
      { status: 400 }
    );
  }

  // Replace 'YOUR_OMDB_API_KEY' with your actual OMDb API key
  // You can get one from http://www.omdbapi.com/
  const OMDB_API_KEY = process.env.OMDB_API_KEY || "YOUR_OMDB_API_KEY";

  if (OMDB_API_KEY === "YOUR_OMDB_API_KEY") {
    console.warn(
      "OMDB_API_KEY is not set. Please replace 'YOUR_OMDB_API_KEY' in src/app/api/search/route.ts or set the OMDB_API_KEY environment variable."
    );
    return NextResponse.json(
      { Response: "False", Error: "API key not configured" },
      { status: 500 }
    );
  }

  try {
    const omdbRes = await fetch(
      `http://www.omdbapi.com/?t=${encodeURIComponent(
        title
      )}&apikey=${OMDB_API_KEY}`
    );
    const data = await omdbRes.json();

    if (data.Response === "True") {
      return NextResponse.json(data);
    } else {
      return NextResponse.json(
        { Response: "False", Error: data.Error || "Movie not found" },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error("Error fetching movie from OMDb:", error);
    return NextResponse.json(
      { Response: "False", Error: "Internal server error" },
      { status: 500 }
    );
  }
}
