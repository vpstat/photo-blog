'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { photos } from '@/lib/data';
import { deletePhotoAction } from '@/app/actions';
import styles from './page.module.css';
import { use } from 'react';

export default function PhotoPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = use(params);
    const photo = photos.find((p) => p.id === id);

    if (!photo) {
        return (
            <div className={`container ${styles.container}`}>
                <p>Photo not found.</p>
                <Link href="/" className={styles.backLink}>← Back to Feed</Link>
            </div>
        );
    }

    const handleDelete = async () => {
        if (confirm('Are you sure you want to delete this memory?')) {
            await deletePhotoAction(photo.id);
            router.push('/');
            router.refresh();
        }
    };

    return (
        <div className={`container ${styles.container}`}>
            <div className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    ← Back to Feed
                </Link>
                <div className={styles.actions}>
                    <Link href={`/edit/${photo.id}`} className={styles.editButton}>
                        Edit
                    </Link>
                    <button onClick={handleDelete} className={styles.deleteButton}>
                        Delete
                    </button>
                </div>
            </div>

            <article className={styles.article}>
                <div className={styles.imageWrapper}>
                    <Image
                        src={photo.url}
                        alt={photo.title}
                        width={photo.width}
                        height={photo.height}
                        className={styles.image}
                        priority
                        sizes="100vw"
                    />
                </div>

                <div className={styles.content}>
                    <h1 className={styles.title}>{photo.title}</h1>
                    <div className={styles.meta}>
                        <span className={styles.photographer}>By {photo.photographer}</span>
                        <span className={styles.date}>{new Date(photo.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <p className={styles.description}>{photo.description}</p>
                </div>
            </article>
        </div>
    );
}
