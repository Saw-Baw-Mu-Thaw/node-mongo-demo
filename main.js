const express = require('express')
const { MongoClient } = require('mongodb')
require('dotenv').config()

const app = express();
const PORT  = process.env.PORT;

const uri = process.env.MONGODB_URI

const client  = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();
        console.log("Connected to MongoDB");
    } catch (e) {
        console.error(e);
    }
}
connectDB();

app.get("/", async (req, res) => {
    res.send("You have connected to SBMT's node mongo API demo app");
})

app.get("/movies", async (req, res) => {
    try {
        const database = client.db("MovieDb");
        const movies = database.collection('movies');

        const cursor = movies.find({});
        const movieList = await cursor.toArray();

        res.json(movieList);
    } catch (error) {
        res.status(500).send("Error fetching movies");
    }
});

app.get('/movies/:title', async (req, res) => {
    try {
        const database = client.db("MovieDb");
        const movies = database.collection('movies');

        const movie = await movies.findOne({ title : req.params.title});

        if(movie) {
            res.json(movie);
        } else {
            res.status(404).send('Movie not found');
        }
    } catch (error) {
        res.status(500).send("Error fetching movie");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});