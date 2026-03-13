import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { TagSchema } from '@/lib/schemas';

export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const searchParams = request.nextUrl.searchParams;
    const user_id = searchParams.get('user_id');

    const query: Record<string, any> = {};
    if (user_id) {
      query.user_id = user_id;
    }

    const tags = await db
      .collection('tags')
      .find(query)
      .sort({ id: 1 })
      .toArray();

    return NextResponse.json(
      { success: true, data: tags },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/tags error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch tags',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const body = await request.json();

    const validated = TagSchema.parse(body);

    const result = await db.collection('tags').insertOne({
      ...validated,
      createdAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        data: { _id: result.insertedId, ...validated },
        message: 'Tag created successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/tags error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create tag',
      },
      { status: 500 }
    );
  }
}
