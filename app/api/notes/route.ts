import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { PaginationSchema, NoteSchema } from '@/lib/schemas';
import { v4 as uuidv4 } from 'uuid';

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

    // Support search by UUID or text search
    const uuid = searchParams.get('uuid');
    if (uuid) {
      query.uuid = uuid;
    } else if (pagination.search) {
      query.$text = { $search: pagination.search };
    }

    const skip = ((pagination.page || 1) - 1) * (pagination.limit || 10);
    const total = await db.collection('notes').countDocuments(query);
    const limit = pagination.limit || 10;

    const notes = await db
      .collection('notes')
      .find(query)
      .skip(skip)
      .limit(limit)
      .sort({ date: -1 })
      .toArray();

    return NextResponse.json(
      {
        success: true,
        data: {
          notes,
          pagination: {
            total,
            page: pagination.page || 1,
            limit,
            pages: Math.ceil(total / limit),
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

export async function POST(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const body = await request.json();

    // Validate note data
    const validated = NoteSchema.parse(body);

    // Generate UUID if not provided
    const noteToCreate = {
      ...validated,
      uuid: validated.uuid || uuidv4(),
      date: validated.date || new Date().toISOString(),
      lastSaveAt: new Date().toISOString(),
    };

    const result = await db.collection('notes').insertOne(noteToCreate);

    return NextResponse.json(
      {
        success: true,
        data: {
          _id: result.insertedId,
          ...noteToCreate,
        },
        message: 'Note created successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/notes error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create note',
      },
      { status: 500 }
    );
  }
}
