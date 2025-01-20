import { User } from "./user.model.js";
import { fetchFromTMDB } from "./tmdb.service.js";

// Search Person
export async function searchPerson(req, res) {
	const { userId } = req.body; // Assuming userId is passed in the request body
	const { query } = req.params;

	try {
		const response = await fetchFromTMDB(
			`https://api.themoviedb.org/3/search/person?query=${query}&include_adult=false&language=en-US&page=1`
		);

		if (!response.results || response.results.length === 0) {
			return res.status(404).json({ success: false, message: "No results found" });
		}

		await User.findByIdAndUpdate(userId, {
			$push: {
				searchHistory: {
					id: response.results[0].id,
					image: response.results[0].profile_path,
					title: response.results[0].name,
					searchType: "person",
					createdAt: new Date(),
				},
			},
		});

		res.status(200).json({ success: true, content: response.results });
	} catch (error) {
		console.error("Error in searchPerson controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

// Search Movie
export async function searchMovie(req, res) {
	const { userId } = req.body; // Assuming userId is passed in the request body
	const { query } = req.params;

	try {
		const response = await fetchFromTMDB(
			`https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=1`
		);

		if (!response.results || response.results.length === 0) {
			return res.status(404).json({ success: false, message: "No results found" });
		}

		await User.findByIdAndUpdate(userId, {
			$push: {
				searchHistory: {
					id: response.results[0].id,
					image: response.results[0].poster_path,
					title: response.results[0].title,
					searchType: "movie",
					createdAt: new Date(),
				},
			},
		});
		res.status(200).json({ success: true, content: response.results });
	} catch (error) {
		console.error("Error in searchMovie controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

// Search TV
export async function searchTv(req, res) {
	const { userId } = req.body; // Assuming userId is passed in the request body
	const { query } = req.params;

	try {
		const response = await fetchFromTMDB(
			`https://api.themoviedb.org/3/search/tv?query=${query}&include_adult=false&language=en-US&page=1`
		);

		if (!response.results || response.results.length === 0) {
			return res.status(404).json({ success: false, message: "No results found" });
		}

		await User.findByIdAndUpdate(userId, {
			$push: {
				searchHistory: {
					id: response.results[0].id,
					image: response.results[0].poster_path,
					title: response.results[0].name,
					searchType: "tv",
					createdAt: new Date(),
				},
			},
		});
		res.status(200).json({ success: true, content: response.results });
	} catch (error) {
		console.error("Error in searchTv controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

// Get Search History
export async function getSearchHistory(req, res) {
	const { userId } = req.body; // Assuming userId is passed in the request body

	try {
		const user = await User.findById(userId).select("searchHistory");

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		res.status(200).json({ success: true, content: user.searchHistory });
	} catch (error) {
		console.error("Error in getSearchHistory controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

// Remove Item from Search History
export async function removeItemFromSearchHistory(req, res) {
	const { userId } = req.body; // Assuming userId is passed in the request body
	const { id } = req.params; // The ID of the search item to remove

	try {
		const updatedUser = await User.findByIdAndUpdate(
			userId,
			{
				$pull: { searchHistory: { id: id } }, // Use the correct ID field for removal
			},
			{ new: true }
		);

		if (!updatedUser) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		res.status(200).json({ success: true, message: "Item removed from search history" });
	} catch (error) {
		console.error("Error in removeItemFromSearchHistory controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}
