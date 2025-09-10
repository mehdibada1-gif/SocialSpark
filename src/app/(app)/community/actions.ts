
'use server';

import { z } from 'zod';
import { adminDb } from '@/lib/firebase-admin';
import { revalidatePath } from 'next/cache';
import { formatDistanceToNow } from 'date-fns';
import { FieldValue } from 'firebase-admin/firestore';

const CreatePostSchema = z.object({
  content: z.string().min(5, 'Post must be at least 5 characters.'),
  authorId: z.string(),
  authorName: z.string(),
  authorAvatar: z.string().optional(),
});

export async function createPostAction(values: z.infer<typeof CreatePostSchema>) {
    const parsed = CreatePostSchema.safeParse(values);
    if (!parsed.success) {
        throw new Error('Invalid input.');
    }

    try {
        await adminDb().collection('posts').add({
            authorId: parsed.data.authorId,
            authorName: parsed.data.authorName,
            authorAvatar: parsed.data.authorAvatar || `https://picsum.photos/seed/${parsed.data.authorId}/100/100`,
            handle: `@${parsed.data.authorName.toLowerCase().replace(/\s/g, '')}`,
            content: parsed.data.content,
            likes: 0,
            comments: 0,
            createdAt: FieldValue.serverTimestamp(),
        });
        revalidatePath('/community');
    } catch (error) {
        console.error('Error creating post:', error);
        throw new Error('Failed to create post in the database.');
    }
}

export async function getPosts() {
    try {
        const postsSnapshot = await adminDb().collection('posts').orderBy('createdAt', 'desc').get();
        
        const posts = postsSnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                author: data.authorName,
                avatar: data.authorAvatar,
                handle: data.handle,
                content: data.content,
                likes: data.likes,
                comments: data.comments,
                image: data.image,
                imageHint: data.imageHint,
                time: data.createdAt ? formatDistanceToNow(data.createdAt.toDate()) + ' ago' : 'Just now',
                createdAt: data.createdAt?.toDate().toISOString() || new Date().toISOString(),
            };
        });

        return posts;

    } catch (error) {
        console.error("Error fetching posts:", error);
        throw new Error("Failed to fetch posts from the database.");
    }
}

const CommentSchema = z.object({
  content: z.string().min(1, 'Comment cannot be empty.'),
  postId: z.string(),
  authorId: z.string(),
  authorName: z.string(),
  authorAvatar: z.string().optional(),
});

export async function addCommentAction(values: z.infer<typeof CommentSchema>) {
    const parsed = CommentSchema.safeParse(values);
    if (!parsed.success) {
        throw new Error('Invalid input.');
    }
    
    const { postId, ...commentData } = parsed.data;
    const postRef = adminDb().collection('posts').doc(postId);
    const commentsCollection = postRef.collection('comments');
    
    const authorAvatar = commentData.authorAvatar || `https://picsum.photos/seed/${commentData.authorId}/100/100`;

    try {
        await adminDb().runTransaction(async (transaction) => {
            transaction.update(postRef, { comments: FieldValue.increment(1) });
            const newCommentRef = commentsCollection.doc();
            transaction.set(newCommentRef, {
                authorId: commentData.authorId,
                authorName: commentData.authorName,
                authorAvatar: authorAvatar,
                content: commentData.content,
                createdAt: FieldValue.serverTimestamp(),
            });
        });
        revalidatePath('/community');
    } catch (error) {
        console.error('Error adding comment:', error);
        throw new Error('Failed to add comment.');
    }
}


export async function getComments(postId: string) {
    try {
        const commentsSnapshot = await adminDb().collection('posts').doc(postId).collection('comments').orderBy('createdAt', 'asc').get();

        return commentsSnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                content: data.content,
                authorName: data.authorName,
                authorAvatar: data.authorAvatar || `https://picsum.photos/seed/${data.authorId}/100/100`,
                time: data.createdAt ? formatDistanceToNow(data.createdAt.toDate()) + ' ago' : 'Just now',
                createdAt: data.createdAt?.toDate().toISOString() || new Date().toISOString(),
            };
        });
    } catch (error) {
        console.error("Error fetching comments:", error);
        throw new Error("Failed to fetch comments.");
    }
}

export async function toggleLikeAction(postId: string, userId: string) {
    const postRef = adminDb().collection('posts').doc(postId);
    const likeRef = postRef.collection('likes').doc(userId);

    try {
        await adminDb().runTransaction(async (transaction) => {
            const likeDoc = await transaction.get(likeRef);
            if (likeDoc.exists) {
                transaction.delete(likeRef);
                transaction.update(postRef, { likes: FieldValue.increment(-1) });
            } else {
                transaction.set(likeRef, { userId, createdAt: FieldValue.serverTimestamp() });
                transaction.update(postRef, { likes: FieldValue.increment(1) });
            }
        });
        revalidatePath('/community');
    } catch (error) {
        console.error('Error toggling like:', error);
        throw new Error('Failed to update like status.');
    }
}

export async function hasUserLikedPost(postId: string, userId: string) {
    if (!userId) return false;
    const likeRef = adminDb().collection('posts').doc(postId).collection('likes').doc(userId);
    const likeDoc = await likeRef.get();
    return likeDoc.exists;
}

export async function getLikedPostsForUser(userId: string): Promise<Set<string>> {
  if (!userId) return new Set();
  try {
    const likedPostIds = new Set<string>();
    const postsQuery = await adminDb().collectionGroup('likes').where('userId', '==', userId).get();
    
    postsQuery.forEach(doc => {
      const postRef = doc.ref.parent.parent;
      if (postRef) {
        likedPostIds.add(postRef.id);
      }
    });

    return likedPostIds;
  } catch (error) {
    console.error('Error fetching user likes:', error);
    return new Set();
  }
}
