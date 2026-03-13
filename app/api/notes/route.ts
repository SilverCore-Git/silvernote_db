import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { connectToDatabase } from '@/lib/mongodb';
import { PaginationSchema } from '@/lib/schemas';

export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const searchParams = request.nextUrl.searchParams;

    const pagination = PaginationSchema.parse({
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
      search: searchParams.get('search'),
      user_id: searchParams.get('user_id'),
    });

    const query: Record<string, any> = {};

    if (pagination.user_id) {
      query.user_id = pagination.user_id;
    }

    if (pagination.search) {
      query.$text = { $search: pagination.search };
    }

    const skip = (pagination.page - 1) * pagination.limit;
    const total = await db.collection('notes').countDocuments(query);

    const notes = await db
      .collection('notes')
      .find(query)
      .skip(skip)
      .limit(pagination.limit)
      .sort({ date: -1 })
      .toArray();

    return NextResponse.json(
      {
        success: true,
        data: {
          notes,
          pagination: {
            total,
            page: pagination.page,
            limit: pagination.limit,
            pages: Math.ceil(total / pagination.limit),
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/notes error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch notes',
      },
      { status: 500 }
    );
  }
}
