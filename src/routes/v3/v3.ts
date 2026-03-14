import { Router, type Request, type Response } from "express";
import { getDB } from "../../db.js";
import { ObjectId } from "mongodb";

const router = Router();


router.get('/:collection/one', async (req: Request, res: Response) => {

    try {

        const db = getDB();
        const { collection }: { collection: string } = req.params as { collection: string }
        const query = { ...req.query };
        
        if (query._id) query._id = new ObjectId(query._id as string) as any;

        const doc = await db.collection(collection).findOne(query);

        res.json(doc);

    } 
    catch (error: any)
    {
        res.status(500).json({ error: error.message });
    }

});

router.get('/:collection/all', async (req: Request, res: Response) => {

    try {

        const db = getDB();
        const { collection }: { collection: string } = req.params as { collection: string }
        const { sort, ...filters } = req.query;

        const dbres = await db.collection(collection)
            .find(filters)
            .sort(parseJsonOrDefault(sort as string, {}))
            .toArray();

        res.json(dbres);

    } 
    catch (error: any) 
    {
        res.status(500).json({ error: error.message });
    }

});

router.get('/:collection', async (req: Request, res: Response) => {

    try {

        const db = getDB();
        const { collection }: { collection: string } = req.params as { collection: string }
        const { sort, skip, limit, ...filters } = req.query;

        const dbres = await db.collection(collection)
            .find(filters)
            .sort(parseJsonOrDefault(sort as string, {}))
            .skip(parseInt(String(skip || '0')))
            .limit(parseInt(String(limit || '10')))
            .toArray();

        res.json(dbres);

    } 
    catch (error: any) 
    {
        res.status(500).json({ error: error.message });
    }

});

router.get('/:collection/length', async (req: Request, res: Response) => {

    try {

        const db = getDB();
        const { collection }: { collection: string } = req.params as { collection: string }

        const count = await db.collection(collection).countDocuments(req.query);

        res.json({ length: count });

    } 
    catch (error: any) 
    {
        res.status(500).json({ error: error.message });
    }

});





router.post('/:collection', async (req: Request, res: Response) => {

    try {

        const db = getDB();
        const { collection }: { collection: string } = req.params as { collection: string }
        const data = req.body;

        if (Array.isArray(data)) 
        {
            const result = await db.collection(collection).insertMany(data);
            return res.status(201).json(result);
        }

        const result = await db.collection(collection).insertOne(data);
        res.status(201).json(result);

    } 
    catch (error: any) 
    {
        res.status(500).json({ error: error.message });
    }

});


router.patch('/:collection', async (req: Request, res: Response) => {

    try {

        const db = getDB();
        const { collection }: { collection: string } = req.params as { collection: string }
        const query = { ...req.query };
        
        if (query._id) query._id = new ObjectId(query._id as string) as any;

        const result = await db.collection(collection).updateMany(
            query, 
            { $set: req.body }
        );
        res.json(result);

    } 
    catch (error: any) 
    {
        res.status(500).json({ error: error.message });
    }

});


router.delete('/:collection', async (req: Request, res: Response) => {

    try {

        const db = getDB();
        const { collection }: { collection: string } = req.params as { collection: string }
        const query = { ...req.query };

        if (query._id) query._id = new ObjectId(query._id as string) as any;

        const result = await db.collection(collection).deleteMany(query);
        res.json(result);

    } 
    catch (error: any) 
    {
        res.status(500).json({ error: error.message });
    }

});






function parseJsonOrDefault(str: string | undefined, defaultValue: any) 
{
    if (!str) return defaultValue;
    try {
        return JSON.parse(str);
    } catch {
        return defaultValue;
    }
}


export default router;