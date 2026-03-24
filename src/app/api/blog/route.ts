import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'public', 'content', 'blog.json');

export async function GET() {
  try {
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    const posts = JSON.parse(fileContents);
    return NextResponse.json(posts);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to read blog posts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newPost = await request.json();
    let posts = [];
    try {
      const fileContents = await fs.readFile(dataFilePath, 'utf8');
      posts = JSON.parse(fileContents);
    } catch (e) {
      posts = [];
    }

    newPost.id = newPost.id || Date.now().toString();
    newPost.date = newPost.date || new Date().toISOString();

    posts.unshift(newPost);
    await fs.writeFile(dataFilePath, JSON.stringify(posts, null, 2), 'utf8');
    
    return NextResponse.json({ success: true, post: newPost });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to write blog post' }, { status: 500 });
  }
}