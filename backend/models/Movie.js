const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    imdbId: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true
    },
    year: {
        type: String
    },
    rated: {
        type: String
    },
    released: {
        type: Date
    },
    runtime: {
        type: String
    },
    genre: {
        type: String
    },
    director: {
        type: String
    },
    writer: {
        type: String
    },
    actors: {
        type: String
    },
    plot: {
        type: String
    },
    language: {
        type: String
    },
    country: {
        type: String
    },
    awards: {
        type: String
    },
    poster: {
        type: String
    },
    ratings: [{
        source: String,
        value: String
    }],
    metascore: {
        type: String
    },
    imdbRating: {
        type: String
    },
    imdbVotes: {
        type: String
    },
    type: {
        type: String
    },
    dvd: {
        type: String
    },
    boxOffice: {
        type: String
    },
    production: {
        type: String
    },
    website: {
        type: String
    },
    // Local application data
    watchCount: {
        type: Number,
        default: 0
    },
    listCount: {
        type: Number,
        default: 0
    },
    // Cache control
    lastUpdated: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Index for better search performance
movieSchema.index({ title: 'text', originalTitle: 'text' });

// Method to update movie cache
movieSchema.methods.updateFromOMDB = function(omdbData) {
    this.title = omdbData.Title;
    this.year = omdbData.Year;
    this.rated = omdbData.Rated;
    this.released = new Date(omdbData.Released);
    this.runtime = omdbData.Runtime;
    this.genre = omdbData.Genre;
    this.director = omdbData.Director;
    this.writer = omdbData.Writer;
    this.actors = omdbData.Actors;
    this.plot = omdbData.Plot;
    this.language = omdbData.Language;
    this.country = omdbData.Country;
    this.awards = omdbData.Awards;
    this.poster = omdbData.Poster;
    this.ratings = omdbData.Ratings.map(r => ({
        source: r.Source,
        value: r.Value
    }));
    this.metascore = omdbData.Metascore;
    this.imdbRating = omdbData.imdbRating;
    this.imdbVotes = omdbData.imdbVotes;
    this.type = omdbData.Type;
    this.dvd = omdbData.DVD;
    this.boxOffice = omdbData.BoxOffice;
    this.production = omdbData.Production;
    this.website = omdbData.Website;
    this.lastUpdated = new Date();
};

// Static method to find or create movie from OMDB data
movieSchema.statics.findOrCreateFromOMDB = async function(omdbData) {
    let movie = await this.findOne({ imdbId: omdbData.imdbID });
    
    if (!movie) {
        movie = new this({
            imdbId: omdbData.imdbID,
            title: omdbData.Title,
            year: omdbData.Year,
            rated: omdbData.Rated,
            released: new Date(omdbData.Released),
            runtime: omdbData.Runtime,
            genre: omdbData.Genre,
            director: omdbData.Director,
            writer: omdbData.Writer,
            actors: omdbData.Actors,
            plot: omdbData.Plot,
            language: omdbData.Language,
            country: omdbData.Country,
            awards: omdbData.Awards,
            poster: omdbData.Poster,
            ratings: omdbData.Ratings.map(r => ({
                source: r.Source,
                value: r.Value
            })),
            metascore: omdbData.Metascore,
            imdbRating: omdbData.imdbRating,
            imdbVotes: omdbData.imdbVotes,
            type: omdbData.Type,
            dvd: omdbData.DVD,
            boxOffice: omdbData.BoxOffice,
            production: omdbData.Production,
            website: omdbData.Website
        });
    } else {
        movie.updateFromOMDB(omdbData);
    }

    await movie.save();
    return movie;
};

// Method to check if cache needs update (older than 24 hours)
movieSchema.methods.needsUpdate = function() {
    if (!this.lastUpdated) return true;
    const hours = (new Date() - this.lastUpdated) / (1000 * 60 * 60);
    return hours > 24;
};

// Method to increment watch count
movieSchema.methods.incrementWatchCount = async function() {
    this.watchCount += 1;
    await this.save();
};

// Method to increment list count
movieSchema.methods.incrementListCount = async function() {
    this.listCount += 1;
    await this.save();
};

// Method to decrement list count
movieSchema.methods.decrementListCount = async function() {
    if (this.listCount > 0) {
        this.listCount -= 1;
        await this.save();
    }
};

const Movie = mongoose.model('Movie', movieSchema);

module.exports = Movie;