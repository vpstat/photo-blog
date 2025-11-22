'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addPhotoAction } from '@/app/actions';
import styles from './page.module.css';

export default function CreatePage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        photographer: '',
    });
    const [imageFile, setImageFile] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageFile(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!imageFile) return;

        setLoading(true);

        // In a real app, we would upload to a storage service here.
        // For this demo, we store the Base64 string directly.
        const newPhoto = {
            id: Date.now().toString(),
            ...formData,
            url: imageFile,
            width: 800, // Placeholder dimensions
            height: 600,
            date: new Date().toISOString(),
        };

        try {
            const result = await addPhotoAction(newPhoto);
            if (result.success) {
                router.push('/');
                router.refresh();
            } else {
                throw new Error(result.error);
            }
        } catch (error: any) {
            console.error('Failed to save photo:', error);
            alert(`Failed to save photo: ${error.message}`);
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className={`container ${styles.container}`}>
            <h1 className={styles.title}>Add New Memory</h1>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                    <label htmlFor="title" className={styles.label}>Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="e.g., First Steps"
                    />
                </div>

                <div className={styles.field}>
                    <label htmlFor="file" className={styles.label}>Photo</label>
                    <input
                        type="file"
                        id="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        required
                        className={styles.input}
                    />
                    {imageFile && (
                        <div className={styles.preview}>
                            <img src={imageFile} alt="Preview" style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '10px' }} />
                        </div>
                    )}
                </div>

                <div className={styles.field}>
                    <label htmlFor="photographer" className={styles.label}>Captured By</label>
                    <input
                        type="text"
                        id="photographer"
                        name="photographer"
                        value={formData.photographer}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="e.g., Dad"
                    />
                </div>

                <div className={styles.field}>
                    <label htmlFor="description" className={styles.label}>Story</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        className={styles.textarea}
                        rows={5}
                        placeholder="Tell the story behind this moment..."
                    />
                </div>

                <button type="submit" className={styles.button} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Memory'}
                </button>
            </form>
        </div>
    );
}
