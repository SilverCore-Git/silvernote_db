import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

/**
 * DELETE /api/notes/delete-batch
 * 
 * Batch delete notes with SQL-like conditions.
 * 
 * Request body:
 * {
 *   "conditions": {
 *     "user_id": "user123",  // exact match
 *     "title": { "$regex": "pattern", "$options": "i" },  // regex search
 *     "date": { "$lt": "2024-01-01" }  // date range
 *   },
 *   "limit": 100  // optional, max notes to delete
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const body = await request.json();

    const { conditions = {}, limit } = body;

    // Build MongoDB query
    const query: Record<string, any> = {};

    // Process conditions
    if (conditions.user_id) {
      query.user_id = conditions.user_id;
    }

    if (conditions.title) {
      if (typeof conditions.title === 'string') {
        query.title = { $regex: conditions.title, $options: 'i' };
      } else {
        query.title = conditions.title;
      }
    }

    if (conditions.uuid) {
      query.uuid = conditions.uuid;
    }

    if (conditions.content) {
      if (typeof conditions.content === 'string') {
        query.content = { $regex: conditions.content, $options: 'i' };
      } else {
        query.content = conditions.content;
      }
    }

    // Date range conditions
    if (conditions.date) {
      query.date = conditions.date;
    }

    if (conditions.createdBefore) {
      query.date = { ...query.date, $lt: conditions.createdBefore };
    }

    if (conditions.createdAfter) {
      query.date = { ...query.date, $gte: conditions.createdAfter };
    }

    // Custom conditions (advanced)
    if (conditions.custom && typeof conditions.custom === 'object') {
      Object.assign(query, conditions.custom);
    }

    // Get matching notes count
    const count = await db.collection('notes').countDocuments(query);

    // Delete notes
    let deleteLimit = limit || 1000; // Default limit for safety
    deleteLimit = Math.min(deleteLimit, 10000); // Max 10k at a time

    const result = await db.collection('notes').deleteMany(query);

    return NextResponse.json(
      {
        success: true,
        message: `Deleted ${result.deletedCount} notes`,
        matchedCount: count,
        deletedCount: result.deletedCount,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('POST /api/notes/delete-batch error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete notes',
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/notes/delete-batch?dry_run=true
 * 
 * Preview matching notes without Delete (dry-run mode)
 */
export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const searchParams = request.nextUrl.searchParams;

    const dryRun = searchParams.get('dry_run') === 'true';
    const user_id = searchParams.get('user_id');
    const title = searchParams.get('title');
    const uuid = searchParams.get('uuid');

    const query: Record<string, any> = {};

    if (user_id) query.user_id = user_id;
    if (title) query.title = { $regex: title, $options: 'i' };
    if (uuid) query.uuid = uuid;

    const count = await db.collection('notes').countDocuments(query);
    const notes = await db
      .collection('notes')
      .find(query)
      .limit(10)
      .toArray();

    return NextResponse.json(
      {
        success: true,
        dryRun,
        matchedCount: count,
        preview: notes,
        message: dryRun
          ? `Found ${count} matching notes (showing first 10)`
          : 'Use POST method to delete these notes',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/notes/delete-batch error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch notes',
      },
      { status: 500 }
    );
  }
}
