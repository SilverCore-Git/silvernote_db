import { Router } from "express";
import { getDB } from "../../db.js";


const router = Router();


// get all tags
router.get("/getall", async (req, res) => {
  try {
    const db = getDB();
    const tags = await db.collection("tags").find().toArray();
    res.json(tags);
  } catch (err:any) {
    res.status(500).json({ error: true, message: err.message || String(err), state: "Error on tag get" });
  }
});


// get length
router.get("/length", async (req, res) => {
  try {
    const db = getDB();
    const length = await db.collection("tags").countDocuments();
    res.json({ length });
  } catch (err) {
    res.status(500).json({ error: "Error on get tag length" });
  }
});


// get tag by uuid
router.get('/get/:uuid', async (req, res) => {
  try {
    const db = getDB();
    const tag = await db.collection("tags").find({ uuid: req.params.uuid }).toArray();
    res.json(tag);
  } catch (err:any) {
    res.status(500).json({ error: true, message: err.message || String(err), state: "Error on tags get" });
  }
});


// get tag by user id
router.get('/get/byuserid/:userid', async (req, res) => {
  try {
    const db = getDB();
    const note = await db.collection("tags").find({ user_id: req.params.userid }).toArray();
    res.json(note);
  } catch (err:any) {
    res.status(500).json({ error: true, message: err.message || String(err) || err.message, state: "Error on tags get" });
  }
});

// get with start and end index
router.get("/get/byuserid/:userid/WithIndex/:start/:end", async (req, res) => {

  try {

    const userId = req.params.userid;
    const start = parseInt(req.params.start) || 0;
    const end = parseInt(req.params.end) || 20;

    // Calcul du nombre d'éléments à récupérer
    // Exemple: de 0 à 10 = 10 éléments.
    const limit = Math.max(0, end - start); 
    const skip = Math.max(0, start);

    const db = getDB();
    const tags = await db.collection("tags")
      .find({ user_id: userId })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    // on renvoye aussi le total pour aider le front à gérer ses limites
    const totalTags = await db.collection("tags").countDocuments({ user_id: userId });

    res.json({
      tags,
      total: totalTags,
      count: tags.length,
      range: { start, end }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching indexed tags" });
  }
  
});


// add a tag
router.post("/push", async (req, res) => {
  try {
    const tag = req.body.tag;
    if (!tag) return res.status(400).json({ error: "Missing body" });

    if (tag._id) delete tag._id;

    const db = getDB();
    const result = await db.collection("tags").insertOne({
      ...tag,
      addedAt: new Date(),
      lastSaveAt: new Date(),
    });

    res.status(201).json({ uuid: tag.uuid, _id: result.insertedId });
  } catch (err:any) {
    res.status(500).json({ error: true, state: "Error on tag push", message: err.message || String(err) });
  }
});


// update a tag
router.post("/update", async (req, res) => {
  try {
    const tag = req.body.tag;
    if (!tag) return res.status(400).json({ error: "Missing body" });

    const db = getDB();
    await db.collection("tags").updateOne(
      { uuid: tag.uuid },
      { $set: { ...tag, lastSaveAt: new Date() } },
      { upsert: true }
    );

    res.status(201).json({ uuid: tag.uuid });
  } catch (err:any) {
    res.status(500).json({ error: true, message: err.message || String(err), state: "Error on tag update" });
  }
});


// delete a tag by uuid
router.delete("/delete/:uuid", async (req, res) => {
  try {
    const uuid = req.params.uuid;
    const db = getDB();
    const result = await db.collection("tags").deleteOne({ uuid });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "tag not found" });
    }

    res.json({ message: "tag deleted with success" });
  } catch (err:any) {
    res.status(500).json({ error: true, message: err.message || String(err), state: "Error on delete" });
  }
});

// delete tags by user id
router.delete("/delete/byuserid/:userid", async (req, res) => {
  try {
    const userid = req.params.userid;
    const db = getDB();
    const result = await db.collection("tags").deleteMany({ user_id: userid });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: true, message: "Tag not found" });
    }

    res.json({ success: true, message: "Tag deleted with success" });
  } catch (err:any) {
    res.status(500).json({ error: true, message: err.message || String(err) || err.message, state: "Error on delete" });
  }
});


export default router;
