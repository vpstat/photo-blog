'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getPhoto } from '@/lib/data';
import { updatePhotoAction } from '@/app/actions';
import styles from './page.module.css';
import { use } from 'react';

export default function EditPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = use(params);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        photographer: '',
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const photo = getPhoto(id);
        if (photo) {
            setFormData({
                title: photo.title,
                description: photo.description,
                photographer: photo.photographer,
            });
        } else {
            router.push('/');
        }
        setLoading(false);
    }, [id, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await updatePhotoAction(id, formData);
        router.push(`/p/${id}`);
        router.refresh();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    if (loading) return <div className={styles.loading}>Loading...</div>;

    return (
        <div className={`container ${styles.container}`}>
            <h1 className={styles.title}>Edit Memory</h1>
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
                    />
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
                    />
                </div>

                <button type="submit" className={styles.button}>
                    Save Changes
                </button>
            </form>
        </div>
    );
}
