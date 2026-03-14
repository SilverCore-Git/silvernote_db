import express, { Request, Response } from "express";
import morgan from "morgan";
import 'dotenv/config';

import { connectDB, getDB } from "./db.js";
import AuthMiddleware from "./middleware/Auth.js";

import notes from "./routes/v1/notes.js";
import notesv2 from "./routes/v2/notes.js";
import tags from "./routes/v1/tags.js";
import visitors from "./routes/v1/visitors.js";
import file from './routes/v1/file.js';
import v3 from "./routes/v3/v3.js";

const app = express();

app.use(express.json({ limit: "1000mb" }));
app.use(morgan('dev'));
app.use(AuthMiddleware);


app.use('/notes', notes);
app.use('/tags', tags);
app.use('/visitors', visitors);
app.use('/file', file);

app.use('/v1/notes', notes);
app.use('/v2/notes', notesv2);
app.use('/v1/tags', tags);
app.use('/v1/visitors', visitors);
app.use('/v1/file', file);

app.use('/v3', v3);


app.get('/ping', (req, res) => {
  const db = getDB();
  res.json(db.command({ ping: 1 }));
})


app.use((req: Request, res: Response) => {
  res.status(404).json({ error:true, message: '404' });
})


app.listen(4587, async () => {
  console.log(`Serveur Express up on localhost:4587`);
  await connectDB();
});