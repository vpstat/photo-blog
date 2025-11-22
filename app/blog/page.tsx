import Link from 'next/link';
import { Suspense } from 'react';
import { photos } from '@/lib/data';
import DateFilter from '@/components/DateFilter';
import styles from './page.module.css';

export default function BlogPage({
    searchParams,
}: {
    searchParams: { start?: string; end?: string; q?: string };
}) {
    let filteredPhotos = photos;

    // Filter by Date
    if (searchParams.start && searchParams.end) {
        const start = new Date(searchParams.start);
        const end = new Date(searchParams.end);
        end.setHours(23, 59, 59, 999);

        filteredPhotos = filteredPhotos.filter((photo) => {
            const photoDate = new Date(photo.date);
            return photoDate >= start && photoDate <= end;
        });
    }

    return (
        <div className={`container ${styles.container}`}>
            <h1 className={styles.title}>Blog</h1>

            <div className={styles.filters}>
                <Suspense fallback={<div>Loading...</div>}>
                    <DateFilter />
                </Suspense>
            </div>

            <div className={styles.grid}>
                {filteredPhotos.length > 0 ? (
                    filteredPhotos.map((photo) => (
                        <article key={photo.id} className={styles.post}>
                            <Link href={`/p/${photo.id}`} className={styles.link}>
                                <h2 className={styles.postTitle}>{photo.title}</h2>
                                <p className={styles.excerpt}>{photo.description}</p>
                                <span className={styles.date}>{new Date(photo.date).toLocaleDateString()}</span>
                            </Link>
                        </article>
                    ))
                ) : (
                    <p className={styles.empty}>No posts found matching your criteria.</p>
                )}
            </div>
        </div>
    );
}
