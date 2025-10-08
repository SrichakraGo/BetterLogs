const mongoose = require('mongoose');

const listSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    name: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    movies: [{
        movieId: {
            type: String,
            required: true
        },
        title: {
            type: String,
            required: true
        },
        poster_path: {
            type: String
        },
        added_date: {
            type: Date,
            default: Date.now
        }
    }],
    isPublic: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('List', listSchema);