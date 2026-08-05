const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const jwt = require('jsonwebtoken');
const port = process.env.PORT || 5000;
const app = express();
const jwtSecret = process.env.JWT_SECRET;

const escapeRegex = (value = '') => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

if (!jwtSecret) {
    throw new Error('JWT_SECRET must be set in the server environment.');
}

// Middleware
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174',
    'https://volunteer-link-dc41c.web.app',
    'https://volunteer-link-dc41c.firebaseapp.com',
    process.env.CLIENT_URL,
].filter(Boolean);

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Origin is not allowed by CORS'));
    },
    credentials: true,
    optionsSuccessStatus: 200,

};
app.use(cors(corsOptions));
app.use(express.json())
const uri = process.env.MONGODB_URI || `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.ro3pzyn.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).send({ message: 'Unauthorized access' });
    }

    const token = authHeader.split(' ')[1];
    jwt.verify(token, jwtSecret, (err, decoded) => {
        if (err) {
            return res.status(403).send({ message: 'Forbidden' });
        }
        req.user = decoded;
        next();
    });
}

async function run() {
    try {
        await client.connect();
        const database = client.db('VolunteerLink');
        const volunteerPostCollection = database.collection('volunteerPosts');
        const volunteerRequestCollection = database.collection('volunteerRequests');

        app.post('/auth/token', (req, res) => {
            const { email, name, photoURL } = req.body;
            if (!email) return res.status(400).send({ message: 'Email is required.' });
            const token = jwt.sign({ email, name, photoURL }, jwtSecret, { expiresIn: '7d' });
            res.send({ token });
        });

        app.post('/volunteer-request', verifyToken, async (req, res) => {
            try {
                const postId = new ObjectId(req.body.VolunteerId);
                const post = await volunteerPostCollection.findOne({ _id: postId });
                if (!post) {
                    return res.status(404).send({ message: 'Volunteer post not found' });
                }

                if (post.organizer?.email === req.user.email) {
                    return res.status(400).send({ message: 'You cannot volunteer for your own post.' });
                }

                const existingRequest = await volunteerRequestCollection.findOne({
                    VolunteerId: String(post._id),
                    email: req.user.email,
                    status: { $ne: 'rejected' },
                });
                if (existingRequest) {
                    return res.status(409).send({ message: 'You have already requested this volunteer post.' });
                }

                const availability = await volunteerPostCollection.updateOne(
                    { _id: postId, volunteersNeeded: { $gt: 0 } },
                    { $inc: { volunteersNeeded: -1 } }
                );
                if (!availability.modifiedCount) {
                    return res.status(400).send({ message: 'Volunteer spots are full' });
                }

                const requestData = {
                    VolunteerId: String(post._id),
                    postTitle: post.postTitle,
                    description: post.description,
                    category: post.category,
                    location: post.location,
                    deadline: post.deadline,
                    organizer: post.organizer,
                    name: req.user.name || req.user.email,
                    email: req.user.email,
                    suggestion: String(req.body.suggestion || req.body.message || '').trim(),
                    phone: String(req.body.phone || '').trim(),
                    status: 'requested',
                    createdAt: new Date().toISOString(),
                };
                const result = await volunteerRequestCollection.insertOne(requestData);
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ message: error.message });
            }
        });

        app.post('/volunteer-post', verifyToken, async (req, res) => {
            const postData = {
                ...req.body,
                volunteersNeeded: Number(req.body.volunteersNeeded),
                organizer: {
                    email: req.user.email,
                    name: req.user.name || req.user.email,
                    photoUrl: req.user.photoURL || '',
                },
                createdAt: new Date().toISOString(),
            };
            if (!postData.postTitle || !postData.description || !postData.category || !postData.location || !postData.deadline || !Number.isInteger(postData.volunteersNeeded) || postData.volunteersNeeded < 1) {
                return res.status(400).send({ message: 'Please provide all required post details.' });
            }
            try {
                const result = await volunteerPostCollection.insertOne(postData);
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ error: error.message });
            }
        });

        app.delete('/delete-task/:id', verifyToken, async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id), 'organizer.email': req.user.email };

            try {
                const result = await volunteerPostCollection.deleteOne(query);
                if (!result.deletedCount) return res.status(404).send({ message: 'Post not found or access denied.' });
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ error: error.message });
            }
        });

        app.put('/update-task/:id', verifyToken, async (req, res) => {
            const id = req.params.id;
            const updatedData = { ...req.body };
            if (updatedData.volunteersNeeded !== undefined) {
                updatedData.volunteersNeeded = Number(updatedData.volunteersNeeded) || 0;
            }
            delete updatedData.organizer;
            delete updatedData.createdAt;
            const query = { _id: new ObjectId(id), 'organizer.email': req.user.email };

            try {
                const result = await volunteerPostCollection.updateOne(query, { $set: updatedData });
                if (!result.matchedCount) return res.status(404).send({ message: 'Post not found or access denied.' });
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ message: error.message });
            }
        });

        app.get('/volunteer-posts', async (req, res) => {
            const search = req.query.search || '';
            const query = search ? { postTitle: { $regex: escapeRegex(search), $options: 'i' } } : {};
            if (req.query.upcoming === 'true') {
                query.deadline = { $gte: new Date().toISOString().slice(0, 10) };
            }
            const limit = Number.parseInt(req.query.limit, 10);

            try {
                let cursor = volunteerPostCollection.find(query).sort({ deadline: 1 });
                if (Number.isInteger(limit) && limit > 0) cursor = cursor.limit(limit);
                const result = await cursor.toArray();
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ error: error.message });
            }
        });

        app.get('/my-posted-tasks/:email', verifyToken, async (req, res) => {
            const email = req.params.email;
            if (email !== req.user.email) return res.status(403).send({ message: 'Forbidden' });
            const query = { 'organizer.email': email };

            try {
                const result = await volunteerPostCollection.find(query).toArray();
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ error: error.message });
            }
        });

        app.get('/my-volunteer-requests/:email', verifyToken, async (req, res) => {
            const email = req.params.email;
            if (email !== req.user.email) return res.status(403).send({ message: 'Forbidden' });
            const query = { email };

            try {
                const result = await volunteerRequestCollection.find(query).toArray();
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ error: error.message });
            }
        });

        app.get('/for-volunteer-requests/:email', verifyToken, async (req, res) => {
            const email = req.params.email;
            if (email !== req.user.email) return res.status(403).send({ message: 'Forbidden' });
            const query = { 'organizer.email': email };

            try {
                const result = await volunteerRequestCollection.find(query).toArray();
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ error: error.message });
            }
        });

        app.delete('/cancel-request/:id', verifyToken, async (req, res) => {
            const id = req.params.id;
            const request = await volunteerRequestCollection.findOne({ _id: new ObjectId(id) });
            if (!request) {
                return res.status(404).send({ message: 'Request not found' });
            }
            if (request.email !== req.user.email) return res.status(403).send({ message: 'Forbidden' });

            if (request.status !== 'rejected') {
                await volunteerPostCollection.updateOne(
                    { _id: new ObjectId(request.VolunteerId) },
                    { $inc: { volunteersNeeded: 1 } }
                );
            }

            const result = await volunteerRequestCollection.deleteOne({ _id: new ObjectId(id) });
            res.send(result);
        });

        app.patch('/update-request/:id', verifyToken, async (req, res) => {
            const id = req.params.id;
            const { status } = req.body;
            const allowedStatuses = ['accepted', 'rejected', 'requested'];
            if (!allowedStatuses.includes(status)) {
                return res.status(400).send({ message: 'Invalid status value' });
            }

            const request = await volunteerRequestCollection.findOne({ _id: new ObjectId(id) });
            if (!request) {
                return res.status(404).send({ message: 'Request not found' });
            }
            if (request.organizer?.email !== req.user.email) return res.status(403).send({ message: 'Forbidden' });

            const updates = { status };
            const originalStatus = request.status?.toLowerCase() || 'requested';

            if (status === 'rejected' && originalStatus !== 'rejected') {
                await volunteerPostCollection.updateOne(
                    { _id: new ObjectId(request.VolunteerId) },
                    { $inc: { volunteersNeeded: 1 } }
                );
            }

            const result = await volunteerRequestCollection.updateOne(
                { _id: new ObjectId(id) },
                { $set: updates }
            );
            res.send(result);
        });

        //get single volunteer details
        app.get('/volunteer/:id', verifyToken, async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };

            try {
                const result = await volunteerPostCollection.findOne(query);
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ error: error.message });
            }
        });


        // Send a ping to confirm a successful connection
        await client.db('admin').command({ ping: 1 });
        console.log('Pinged your deployment. You successfully connected to MongoDB!');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
    }
}

run().catch(console.dir);



app.get('/', (req, res) => {
    res.send('Hello World!');
});
// Vercel imports the Express app as a serverless function. Start a local
// listener only when this file is run directly with `node index.js`.
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is running on port: ${port}`);
    });
}

module.exports = app;
