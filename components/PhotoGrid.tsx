import { Photo } from '@/lib/data';
import PhotoCard from './PhotoCard';
import styles from './PhotoGrid.module.css';

interface PhotoGridProps {
    photos: Photo[];
}

export default function PhotoGrid({ photos }: PhotoGridProps) {
    return (
        <div className={styles.grid}>
            {photos.map((photo) => (
                <div key={photo.id} className={styles.item}>
                    <PhotoCard photo={photo} />
                </div>
            ))}
        </div>
    );
}
