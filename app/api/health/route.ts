import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET() {
  const startTime = Date.now();

  try {
    // Check database connection
    const { db } = await connectToDatabase();
    const dbStartTime = Date.now();

    // Ping database
    const pingResult = await db
      .collection('notes')
      .findOne({}, { projection: { _id: 1 } })
      .catch(() => null);

    const dbPing = Date.now() - dbStartTime;
    const isDatabaseHealthy = pingResult !== null || dbPing < 1000;

    // Get notes count
    const notesCount = await db.collection('notes').countDocuments().catch(() => 0);

    // Get tags count
    const tagsCount = await db.collection('tags').countDocuments().catch(() => 0);

    const apiResponseTime = Date.now() - startTime;

    // Determine overall status
    let overallStatus: 'healthy' | 'warning' | 'error' = 'healthy';
    if (!isDatabaseHealthy) {
      overallStatus = 'warning';
    }
    if (apiResponseTime > 5000) {
      overallStatus = 'warning';
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          status: overallStatus,
          database: {
            status: isDatabaseHealthy,
            message: isDatabaseHealthy ? 'Connected' : 'Connection slow or unavailable',
            ping: dbPing,
          },
          api: {
            status: true,
            message: 'API responding normally',
            responseTime: apiResponseTime,
          },
          notes_endpoint: {
            status: true,
            total: notesCount,
          },
          tags_endpoint: {
            status: true,
            total: tagsCount,
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/health error:', error);

    const apiResponseTime = Date.now() - startTime;

    return NextResponse.json(
      {
        success: true,
        data: {
          status: 'error',
          database: {
            status: false,
            message: error instanceof Error ? error.message : 'Connection failed',
            ping: 0,
          },
          api: {
            status: true,
            message: 'API responding but database unavailable',
            responseTime: apiResponseTime,
          },
          notes_endpoint: {
            status: false,
            total: 0,
          },
          tags_endpoint: {
            status: false,
            total: 0,
          },
        },
      },
      { status: 200 }
    );
  }
}
