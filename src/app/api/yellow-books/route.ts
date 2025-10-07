import { NextRequest, NextResponse } from 'next/server';
import { YellowBookEntrySchema, YellowBookEntry } from '../../../../libs/contract/src/schemas';
import yellowBooksData from '../../../../data/yellow-books.json';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'yellow-books.json');

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';

    let entries: YellowBookEntry[] = yellowBooksData.map(entry => ({
      ...entry,
      createdAt: new Date(entry.createdAt),
      updatedAt: new Date(entry.updatedAt)
    }));

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      entries = entries.filter(entry =>
        entry.name.toLowerCase().includes(searchLower) ||
        entry.category.toLowerCase().includes(searchLower) ||
        entry.description?.toLowerCase().includes(searchLower) ||
        entry.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Filter by category
    if (category) {
      entries = entries.filter(entry =>
        entry.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    // Sort by creation date (newest first)
    entries.sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());

    return NextResponse.json({
      success: true,
      data: entries,
      count: entries.length
    });
  } catch (error) {
    console.error('Error fetching yellow book entries:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch entries' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate with Zod schema
    const validatedData = YellowBookEntrySchema.parse({
      ...body,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // Read current data
    const fileContent = await readFile(dataFilePath, 'utf-8');
    const currentData = JSON.parse(fileContent);

    // Add new entry
    currentData.push({
      ...validatedData,
      createdAt: validatedData.createdAt!.toISOString(),
      updatedAt: validatedData.updatedAt!.toISOString()
    });

    // Write back to file
    await writeFile(dataFilePath, JSON.stringify(currentData, null, 2));

    return NextResponse.json({
      success: true,
      data: validatedData
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating yellow book entry:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create entry' },
      { status: 500 }
    );
  }
}
