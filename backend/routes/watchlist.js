const express = require('express');
const Watchlist = require('../models/watchlistModel');
const auth = require('../middleware/auth');
const router = express.Router();

// Get user's watchlist
router.get('/', auth, async (req, res) => {
  try {
    let watchlist = await Watchlist.findOne({ user: req.userId })
      .populate('movies.movie', 'title poster year director');
    
    if (!watchlist) {
      watchlist = new Watchlist({ user: req.userId, movies: [] });
      await watchlist.save();
    }

    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add movie to watchlist
router.post('/:movieId', auth, async (req, res) => {
  try {
    let watchlist = await Watchlist.findOne({ user: req.userId });
    
    if (!watchlist) {
      watchlist = new Watchlist({ user: req.userId, movies: [] });
    }

    // Check if movie already in watchlist
    if (watchlist.movies.some(m => m.movie.toString() === req.params.movieId)) {
      return res.status(400).json({ error: 'Movie already in watchlist' });
    }

    watchlist.movies.unshift({ movie: req.params.movieId });
    await watchlist.save();

    const populatedWatchlist = await Watchlist.findById(watchlist._id)
      .populate('movies.movie', 'title poster year');

    res.json(populatedWatchlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove movie from watchlist
router.delete('/:movieId', auth, async (req, res) => {
  try {
    const watchlist = await Watchlist.findOne({ user: req.userId });
    
    if (!watchlist) {
      return res.status(404).json({ error: 'Watchlist not found' });
    }

    watchlist.movies = watchlist.movies.filter(
      m => m.movie.toString() !== req.params.movieId
    );

    await watchlist.save();
    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;