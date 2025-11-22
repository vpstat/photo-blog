export interface Photo {
    id: string;
    title: string;
    description: string;
    url: string;
    width: number;
    height: number;
    photographer: string;
    date: string;
}

export let photos: Photo[] = [
    {
        id: '1',
        title: 'First Smile',
        description: 'The moment she smiled at us for the first time. Pure magic.',
        url: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&auto=format&fit=crop&q=60',
        width: 800,
        height: 600,
        photographer: 'Dad',
        date: '2023-10-15T10:00:00Z',
    },
    {
        id: '2',
        title: 'Tiny Toes',
        description: 'Those little feet that will one day run the world.',
        url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&auto=format&fit=crop&q=60',
        width: 800,
        height: 600,
        photographer: 'Mom',
        date: '2023-11-02T14:30:00Z',
    },
    {
        id: '3',
        title: 'Sleepy Head',
        description: 'Dreaming of milk and cuddles.',
        url: 'https://images.unsplash.com/photo-1510154221590-ff63e90a136f?w=800&auto=format&fit=crop&q=60',
        width: 800,
        height: 600,
        photographer: 'Dad',
        date: '2023-12-25T09:00:00Z',
    },
];

export function addPhoto(photo: Photo) {
    photos.unshift(photo);
}

export function deletePhoto(id: string) {
    photos = photos.filter((photo) => photo.id !== id);
}

export function updatePhoto(id: string, updatedPhoto: Partial<Photo>) {
    const index = photos.findIndex((p) => p.id === id);
    if (index !== -1) {
        photos[index] = { ...photos[index], ...updatedPhoto };
    }
}

export function getPhoto(id: string) {
    return photos.find((p) => p.id === id);
}
