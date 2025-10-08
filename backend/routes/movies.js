const express = require('express');
const axios = require('axios');
const Movie = require('../models/Movie');
const router = express.Router();

const OMDB_API_KEY = process.env.OMDB_API_KEY;
const OMDB_BASE_URL = 'http://www.omdbapi.com';

// Helper function to fetch from OMDB API
async function fetchFromOMDB(params) {
  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: OMDB_API_KEY,
        ...params
      }
    });
    return response.data;
  } catch (error) {
    console.error('OMDB API Error:', error);
    throw new Error('Failed to fetch from OMDB API');
  }
}

// Get popular movies (most watched in our database)
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const movies = await Movie.find()
      .sort('-watchCount')
      .skip(skip)
      .limit(limit);

    const total = await Movie.countDocuments();

    res.json({
      movies,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search movies
router.get('/search', async (req, res) => {
  try {
    const { q: query, page = 1 } = req.query;
    const omdbData = await fetchFromOMDB({
      s: query,
      type: 'movie',
      page
    });

    if (omdbData.Response === 'False') {
      return res.json({
        movies: [],
        currentPage: 1,
        totalPages: 1,
        total: 0
      });
    }

    // Cache the movies in our database
    const movies = await Promise.all(
      omdbData.Search.map(async (movieData) => {
        let movie = await Movie.findOne({ imdbId: movieData.imdbID });
        if (!movie) {
          // Get full movie details from OMDB
          const fullMovieData = await fetchFromOMDB({ i: movieData.imdbID });
          movie = await Movie.findOrCreateFromOMDB(fullMovieData);
        } else if (movie.needsUpdate()) {
          const fullMovieData = await fetchFromOMDB({ i: movieData.imdbID });
          movie.updateFromOMDB(fullMovieData);
          await movie.save();
        }
        return movie;
      })
    );

    res.json({
      movies,
      currentPage: parseInt(page),
      totalPages: Math.ceil(parseInt(omdbData.totalResults) / 10),
      total: parseInt(omdbData.totalResults)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get movie by IMDB ID
router.get('/:imdbId', async (req, res) => {
  try {
    let movie = await Movie.findOne({ imdbId: req.params.imdbId });

    if (!movie || movie.needsUpdate()) {
      const omdbData = await fetchFromOMDB({ i: req.params.imdbId });
      if (omdbData.Response === 'False') {
        return res.status(404).json({ error: 'Movie not found' });
      }

      if (!movie) {
        movie = await Movie.findOrCreateFromOMDB(omdbData);
      } else {
        movie.updateFromOMDB(omdbData);
        await movie.save();
      }
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get top rated movies (by IMDb rating)
router.get('/discover/top-rated', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const movies = await Movie.find()
      .sort('-imdbRating')
      .skip(skip)
      .limit(limit);

    const total = await Movie.countDocuments();

    res.json({
      movies,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get recent movies (by Year)
router.get('/discover/recent', async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const omdbData = await fetchFromOMDB({
      s: 'year',
      y: currentYear.toString(),
      type: 'movie'
    });

    if (omdbData.Response === 'False') {
      return res.json({
        movies: [],
        currentPage: 1,
        totalPages: 1,
        total: 0
      });
    }

    // Cache the movies in our database
    const movies = await Promise.all(
      omdbData.Search.map(async (movieData) => {
        let movie = await Movie.findOne({ imdbId: movieData.imdbID });
        if (!movie) {
          const fullMovieData = await fetchFromOMDB({ i: movieData.imdbID });
          movie = await Movie.findOrCreateFromOMDB(fullMovieData);
        }
        return movie;
      })
    );

    res.json({
      movies,
      currentPage: 1,
      totalPages: Math.ceil(parseInt(omdbData.totalResults) / 10),
      total: parseInt(omdbData.totalResults)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;