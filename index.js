const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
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

async function run() {
  try {
    await client.connect();
    const db = client.db("bookShopDB");
    const itemCollection = db.collection("items");

    console.log("✅ Database Connected Successfully!");

    // --- API Routes ---
    
    // Get All Items
    app.get('/items', async (req, res) => {
        const result = await itemCollection.find().toArray();
        res.send(result);
    });

    // Get Single Item
    app.get('/items/:id', async (req, res) => {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await itemCollection.findOne(query);
        res.send(result);
    });

    // Add Item
    app.post('/items', async (req, res) => {
        const item = req.body;
        const result = await itemCollection.insertOne(item);
        res.send(result);
    });

    // Root Route
    app.get('/', (req, res) => {
        res.send('Book Shop Server Running');
    });

  } catch (error) {
    console.log(error);
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});