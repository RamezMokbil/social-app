import { Post, User, PostWithUser, Comment } from "./types";

const BASE_URL = "https://gorest.co.in/public/v2";
const API_TOKEN = "106c741828bee030420882b0a352e211896b594e9c2a7b734ad4b25c2027f6d8";

function authHeaders() {
  return {
    Authorization: `Bearer ${API_TOKEN}`,
    "Content-Type": "application/json",
  };
}

async function fetchUser(userId: number): Promise<User | null> {
  try {
    const res = await fetch(`${BASE_URL}/users/${userId}`, {
      headers: authHeaders(),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchPosts(): Promise<PostWithUser[]> {
  const res = await fetch(`${BASE_URL}/posts`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  const posts: Post[] = await res.json();

  const userIds = [...new Set(posts.map((p) => p.user_id))];

  const users = await Promise.all(userIds.map((id) => fetchUser(id)));

  const userMap: Record<number, string> = {};
  users.forEach((user) => {
    if (user) {
      userMap[user.id] = user.name;
    }
  });

  return posts.map((post) => ({
    ...post,
    userName: userMap[post.user_id] || "Unknown User",
  }));
}

export async function fetchComments(postId: number): Promise<Comment[]> {
  const res = await fetch(`${BASE_URL}/posts/${postId}/comments`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch comments");
  }

  return await res.json();
}
