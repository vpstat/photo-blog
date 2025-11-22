'use server';

import { photos, Photo } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function addPhotoAction(photo: Photo) {
    console.log('Adding photo:', photo.id);
    try {
        photos.unshift(photo);
        revalidatePath('/');
        return { success: true };
    } catch (error: any) {
        console.error('Server Action Error:', error);
        return { success: false, error: error.message || 'Failed to save photo' };
    }
}

export async function deletePhotoAction(id: string) {
    const index = photos.findIndex((p) => p.id === id);
    if (index !== -1) {
        photos.splice(index, 1);
        revalidatePath('/');
    }
}

export async function updatePhotoAction(id: string, updatedPhoto: Partial<Photo>) {
    const index = photos.findIndex((p) => p.id === id);
    if (index !== -1) {
        photos[index] = { ...photos[index], ...updatedPhoto };
        revalidatePath('/');
        revalidatePath(`/p/${id}`);
    }
}
