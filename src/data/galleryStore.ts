import { GALLERY_ITEMS, type GalleryItem } from './gallery';

const STORAGE_KEY = 'artisan-glam-gallery-items-v1';
const UPDATE_EVENT = 'artisan-glam-gallery-updated';

export function loadGalleryItems(): GalleryItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return GALLERY_ITEMS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return GALLERY_ITEMS;
    return parsed as GalleryItem[];
  } catch {
    return GALLERY_ITEMS;
  }
}

export function saveGalleryItems(items: GalleryItem[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
}

export function resetGalleryItems(): GalleryItem[] {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
  return GALLERY_ITEMS;
}

export function subscribeGalleryUpdates(callback: () => void): () => void {
  const onUpdate = () => callback();
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener(UPDATE_EVENT, onUpdate);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(UPDATE_EVENT, onUpdate);
    window.removeEventListener('storage', onStorage);
  };
}
