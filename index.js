const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: "*", // পরে এখানে আপনার ফ্রন্টএন্ডের vercel লিংক দেবেন
    credentials: true
}));
app.use(express.json());

// MongoDB URI
const uri = process.env.MONGO_URI;

// Client Setup
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Vercel এর জন্য কানেকশন হেল্পার ফাংশন
async function dbConnect() {
    try {
        await client.connect();
        return client.db("bookShopDB").collection("items");
    } catch (error) {
        console.error("DB Connect Error:", error);
    }
}

// --- API Routes (এখন run ফাংশনের বাইরে) ---

app.get('/', (req, res) => {
    res.send('Book Shop Server Running');
});

// Get All Items
app.get('/items', async (req, res) => {
    const itemCollection = await dbConnect();
    const result = await itemCollection.find().toArray();
    res.send(result);
});

// Get Single Item
app.get('/items/:id', async (req, res) => {
    const itemCollection = await dbConnect();
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    const result = await itemCollection.findOne(query);
    res.send(result);
});

// Add Item
app.post('/items', async (req, res) => {
    const itemCollection = await dbConnect();
    const item = req.body;
    const result = await itemCollection.insertOne(item);
    res.send(result);
});

// Local এ চালানোর জন্য
if (process.env.NODE_ENV !== 'production') {
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

// Vercel এর জন্য এই লাইনটি খুব গুরুত্বপূর্ণ
module.exports = app;