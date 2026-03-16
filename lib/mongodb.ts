import { MongoClient, Db } from 'mongodb';

const db_credentials = {
  user: process.env.DB_USER,
  pass: process.env.DB_PASS,
  host: process.env.DB_HOST,
};

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  try {
    const uri: string = `mongodb://${db_credentials.user}:${db_credentials.pass}@${db_credentials.host}/?directConnection=true&serverSelectionTimeoutMS=2000&authSource=silvernote&appName=mongosh+2.5.8`;
    const client = new MongoClient(uri);

    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db(process.env.MONGODB_DB);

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
