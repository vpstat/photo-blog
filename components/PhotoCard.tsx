import Image from 'next/image';
import Link from 'next/link';
import { Photo } from '@/lib/data';
import styles from './PhotoCard.module.css';

interface PhotoCardProps {
    photo: Photo;
}

export default function PhotoCard({ photo }: PhotoCardProps) {
    return (
        <Link href={`/p/${photo.id}`} className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image
                    src={photo.url}
                    alt={photo.title}
                    width={photo.width}
                    height={photo.height}
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className={styles.overlay}>
                    <h3 className={styles.title}>{photo.title}</h3>
                    <p className={styles.photographer}>by {photo.photographer}</p>
                </div>
            </div>
        </Link>
    );
}
