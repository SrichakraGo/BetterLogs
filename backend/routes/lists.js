// routes/lists.js
const express = require('express');
const List = require('../models/listModel');
const auth = require('../middleware/auth');
const router = express.Router();

// Create list
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, isPublic } = req.body;
    const list = new List({
      user: req.userId,
      title,
      description,
      isPublic
    });
    await list.save();
    res.status(201).json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's lists
router.get('/user/:userId', async (req, res) => {
  try {
    const query = { user: req.params.userId };
    
    // Only show public lists if not the owner
    if (req.query.userId !== req.params.userId) {
      query.isPublic = true;
    }

    const lists = await List.find(query)
      .populate('movies.movie', 'title poster year')
      .sort('-createdAt');
    res.json(lists);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get list by ID
router.get('/:id', async (req, res) => {
  try {
    const list = await List.findById(req.params.id)
      .populate('user', 'username avatar')
      .populate('movies.movie', 'title poster year director');
    
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update list
router.put('/:id', auth, async (req, res) => {
  try {
    const list = await List.findById(req.params.id);
    
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }

    if (list.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { title, description, isPublic } = req.body;
    list.title = title || list.title;
    list.description = description !== undefined ? description : list.description;
    list.isPublic = isPublic !== undefined ? isPublic : list.isPublic;
    list.updatedAt = Date.now();

    await list.save();
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add movie to list
router.post('/:id/movies', auth, async (req, res) => {
  try {
    const list = await List.findById(req.params.id);
    
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }

    if (list.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { movieId, notes } = req.body;
    
    // Check if movie already in list
    if (list.movies.some(m => m.movie.toString() === movieId)) {
      return res.status(400).json({ error: 'Movie already in list' });
    }

    list.movies.push({
      movie: movieId,
      notes,
      order: list.movies.length
    });

    list.updatedAt = Date.now();
    await list.save();
    
    const populatedList = await List.findById(list._id)
      .populate('movies.movie', 'title poster year');
    
    res.json(populatedList);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove movie from list
router.delete('/:id/movies/:movieId', auth, async (req, res) => {
  try {
    const list = await List.findById(req.params.id);
    
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }

    if (list.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    list.movies = list.movies.filter(m => m.movie.toString() !== req.params.movieId);
    list.updatedAt = Date.now();
    await list.save();
    
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete list
router.delete('/:id', auth, async (req, res) => {
  try {
    const list = await List.findById(req.params.id);
    
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }

    if (list.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await list.deleteOne();
    res.json({ message: 'List deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Like/unlike list
router.post('/:id/like', auth, async (req, res) => {
  try {
    const list = await List.findById(req.params.id);
    
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }

    const likeIndex = list.likes.indexOf(req.userId);
    
    if (likeIndex > -1) {
      list.likes.splice(likeIndex, 1);
    } else {
      list.likes.push(req.userId);
    }

    await list.save();
    res.json({ likes: list.likes.length, liked: likeIndex === -1 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
