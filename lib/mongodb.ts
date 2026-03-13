import { MongoClient, Db, MongoClientOptions } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

if (!MONGODB_DB) {
  throw new Error('Please define the MONGODB_DB environment variable inside .env.local');
}

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  try {
    const client = new MongoClient(MONGODB_URI, {
      maxPoolSize: 10,
      minPoolSize: 2,
    } as MongoClientOptions);

    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db(MONGODB_DB);

    // Create indexes
    try {
      const notesCollection = db.collection('notes');
      await notesCollection.createIndex({ user_id: 1 });
      await notesCollection.createIndex({ title: 'text', content: 'text' });
      await notesCollection.createIndex({ uuid: 1 });

      const tagsCollection = db.collection('tags');
      await tagsCollection.createIndex({ user_id: 1 });
      await tagsCollection.createIndex({ uuid: 1 });
    } catch (indexError) {
      console.warn('Index creation warning:', indexError);
    }

    cachedClient = client;
    cachedDb = db;

    return { client, db };
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

export async function disconnectFromDatabase(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
    console.log('✅ Disconnected from MongoDB');
  }
}
