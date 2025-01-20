import { User } from "./user.model.js";
import { fetchFromTMDB } from "./tmdb.service.js";

async function addToSearchHistory(userId, searchItem) {
	try {
		// Push the search item to the user's search history
		await User.findByIdAndUpdate(userId, {
			$push: {
				searchHistory: {
					...searchItem,
					createdAt: new Date(),
				},
			},
		});
	} catch (error) {
		console.error("Error updating search history:", error.message);
		throw new Error("Failed to update search history");
	}
}

export async function searchPerson(req, res) {
	const { query } = req.params;
	try {
		const response = await fetchFromTMDB(
			`https://api.themoviedb.org/3/search/person?query=${query}&include_adult=false&language=en-US&page=1`
		);

		if (response.results.length === 0) {
			return res.status(404).send(null);
		}

		// Add the search item to the search history
		await addToSearchHistory(req.user, {
			id: response.results[0].id,
			image: response.results[0].profile_path,
			title: response.results[0].name,
			searchType: "person",
		});

		res.status(200).json({ success: true, content: response.results });
	} catch (error) {
		console.log("Error in searchPerson controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

export async function searchMovie(req, res) {
	const { query } = req.params;

	try {
		const response = await fetchFromTMDB(
			`https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=1`
		);

		if (response.results.length === 0) {
			return res.status(404).send(null);
		}

		// Add the search item to the search history
		await addToSearchHistory(req.user, {
			id: response.results[0].id,
			image: response.results[0].poster_path,
			title: response.results[0].title,
			searchType: "movie",
		});

		res.status(200).json({ success: true, content: response.results });
	} catch (error) {
		console.log("Error in searchMovie controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

export async function searchTv(req, res) {
	const { query } = req.params;

	try {
		const response = await fetchFromTMDB(
			`https://api.themoviedb.org/3/search/tv?query=${query}&include_adult=false&language=en-US&page=1`
		);

		if (response.results.length === 0) {
			return res.status(404).send(null);
		}

		// Add the search item to the search history
		await addToSearchHistory(req.user, {
			id: response.results[0].id,
			image: response.results[0].poster_path,
			title: response.results[0].name,
			searchType: "tv",
		});

		res.json({ success: true, content: response.results });
	} catch (error) {
		console.log("Error in searchTv controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

export async function getSearchHistory(req, res) {
  try {
    if (!req.user || !req.user.userId) {
      return res.status(401).json({ success: false, message: "User not authenticated" });
    }

    const user = await User.findById(req.user.userId);  // Fetch user from DB based on userId
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, content: user.searchHistory || [] });
  } catch (error) {
    console.error("Error in getSearchHistory:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}


export async function removeItemFromSearchHistory(req, res) {
	let { id } = req.params;

	id = parseInt(id);

	try {
		await User.findByIdAndUpdate(req.user, {
			$pull: {
				searchHistory: { id: id },
			},
		});

		res.status(200).json({ success: true, message: "Item removed from search history" });
	} catch (error) {
		console.log("Error in removeItemFromSearchHistory controller: ", error.message);
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}
