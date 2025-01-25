import { fetchFromTMDB } from "./tmdb.service.js";

export async function getTrendingMovie(req, res) {
	try {
		const data = await fetchFromTMDB("https://api.themoviedb.org/3/trending/movie/day?language=en-US");
		const randomMovie = data.results[Math.floor(Math.random() * data.results?.length)];

		res.json({ success: true, content: randomMovie });
	} catch (error) {
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

export async function getMovieTrailers(req, res) {
	const { id } = req.params;

	// Example of trailer data you might have for Google Drive videos
	const googleDriveTrailers = [
		{
			fileId: "1_8lJX8zdg9ot5ONR4NA_EPbmLyNyWdGS", // Google Drive File ID
			previewUrl: "https://drive.google.com/file/d/1_8lJX8zdg9ot5ONR4NA_EPbmLyNyWdGS/preview",
		},
		// Add more trailer file IDs here
	];

	// Assuming you have logic to fetch the trailers based on the movie ID
	const trailers = googleDriveTrailers; // Replace with your own logic if needed

	// Check if trailers are found, if not, send a default one
	if (!trailers || trailers.length === 0) {
		return res.status(404).json({ success: false, message: "No trailers found." });
	}

	// Return the trailers in the response
	res.json({ success: true, trailers });
}

export async function getMovieDetails(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}?language=en-US`);
		res.status(200).json({ success: true, content: data });
	} catch (error) {
		if (error.message.includes("404")) {
			return res.status(404).send(null);
		}

		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

export async function getSimilarMovies(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`);
		res.status(200).json({ success: true, similar: data.results });
	} catch (error) {
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

export async function getMoviesByCategory(req, res) {
	const { category } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`);
		res.status(200).json({ success: true, content: data.results });
	} catch (error) {
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}