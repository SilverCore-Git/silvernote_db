import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const { db } = await connectToDatabase();

    // Get total notes count
    const totalNotes = await db.collection('notes').countDocuments();

    // Get unique users count
    const totalUsers = await db
      .collection('notes')
      .distinct('user_id')
      .then((users) => users.filter((u) => u).length);

    // Get total tags count
    const totalTags = await db.collection('tags').countDocuments();

    // Get notes created in last 24 hours
    const last24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const notesLast24h = await db.collection('notes').countDocuments({
      date: { $gte: last24h.toISOString() },
    });

    // Get average note length
    const notes = await db
      .collection('notes')
      .aggregate([
        {
          $group: {
            _id: null,
            avgLength: { $avg: { $strLenCP: '$content' } },
          },
        },
      ])
      .toArray();

    const averageNoteLength = notes[0]?.avgLength || 0;

    // Get top users
    const topUsers = await db
      .collection('notes')
      .aggregate([
        {
          $group: {
            _id: '$user_id',
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
        { $limit: 20 },
        {
          $project: {
            _id: 0,
            user_id: '$_id',
            count: 1,
          },
        },
      ])
      .toArray();

    return NextResponse.json(
      {
        success: true,
        data: {
          totalNotes,
          totalUsers,
          totalTags,
          notesLast24h,
          averageNoteLength,
          topUsers,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/stats error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch statistics',
      },
      { status: 500 }
    );
  }
}
