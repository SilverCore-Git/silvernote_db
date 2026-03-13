import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { connectToDatabase } from '@/lib/mongodb';
import { TagUpdateSchema } from '@/lib/schemas';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { db } = await connectToDatabase();

    let query: Record<string, any> = {};
    if (ObjectId.isValid(params.id)) {
      query = { _id: new ObjectId(params.id) };
    } else {
      query = { uuid: params.id };
    }

    const tag = await db.collection('tags').findOne(query);

    if (!tag) {
      return NextResponse.json(
        { success: false, error: 'Tag not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: tag },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/tags/[id] error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tag' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { db } = await connectToDatabase();
    const body = await request.json();

    const validated = TagUpdateSchema.parse(body);

    let query: Record<string, any> = {};
    if (ObjectId.isValid(params.id)) {
      query = { _id: new ObjectId(params.id) };
    } else {
      query = { uuid: params.id };
    }

    const result = await db.collection('tags').findOneAndUpdate(
      query,
      {
        $set: {
          ...validated,
          updatedAt: new Date(),
        },
      },
      { returnDocument: 'after' }
    );

    if (!result.value) {
      return NextResponse.json(
        { success: false, error: 'Tag not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: result.value, message: 'Tag updated successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('PATCH /api/tags/[id] error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update tag',
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { db } = await connectToDatabase();

    let query: Record<string, any> = {};
    if (ObjectId.isValid(params.id)) {
      query = { _id: new ObjectId(params.id) };
    } else {
      query = { uuid: params.id };
    }

    const result = await db.collection('tags').deleteOne(query);

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Tag not found' },
        { status: 404 }
      );
    }

    // Also remove tag from all notes
    await db.collection('notes').updateMany(
      {},
      {
        $pull: {
          tags: {
            // Find tag id from the query
          },
        },
      }
    );

    return NextResponse.json(
      { success: true, message: 'Tag deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE /api/tags/[id] error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete tag' },
      { status: 500 }
    );
  }
}
