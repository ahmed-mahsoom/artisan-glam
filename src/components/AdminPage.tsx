import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { GalleryCategory, GalleryItem } from '../data/gallery';
import {
  loadGalleryItems,
  resetGalleryItems,
  saveGalleryItems,
} from '../data/galleryStore';
import { STUDIO_CONFIG } from '../config/studio';

interface AdminPageProps {
  onBackToSite: () => void;
}

type EditableCategory = Exclude<GalleryCategory, 'all'>;

const EMPTY_FORM: Omit<GalleryItem, 'id'> = {
  title: '',
  category: 'henna',
  categoryLabel: 'Bridal Henna',
  caption: '',
  src: '',
  alt: '',
  aspectClass: 'aspect-[4/5]',
};

const AUTH_SESSION_KEY = 'artisan-glam-admin-unlocked';

export function AdminPage({ onBackToSite }: AdminPageProps) {
  const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD ?? '';
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    if (!configuredPassword) return true;
    try {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [items, setItems] = useState<GalleryItem[]>(() => loadGalleryItems());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Omit<GalleryItem, 'id'>>(EMPTY_FORM);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (passwordInput === configuredPassword) {
      setIsUnlocked(true);
      setAuthError('');
      setPasswordInput('');
      try {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  };

  if (!isUnlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF6F0] px-4 text-[#382A26]">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm border border-[#382A26]/15 bg-white p-7 shadow-sm"
        >
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#8A7062]">
            {STUDIO_CONFIG.brand.name}
          </p>
          <h1 className="mt-2 font-serif text-3xl text-[#382A26]">Admin Access</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#8A7062]">
            Enter the admin password configured in your environment file to manage
            gallery images.
          </p>

          <label className="mt-5 block text-xs uppercase tracking-[0.14em] text-[#8A7062]">
            Password
            <input
              type="password"
              required
              autoFocus
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter admin password"
              className="mt-1.5 w-full border border-[#382A26]/20 bg-[#FAF6F0] px-3 py-2.5 text-sm normal-case tracking-normal text-[#382A26]"
            />
          </label>

          {authError && (
            <p className="mt-2 text-xs text-red-700" role="alert">
              {authError}
            </p>
          )}

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="flex-1 cursor-pointer border border-[#382A26]/20 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-[#E9DCCB]/40"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 cursor-pointer bg-[#382A26] py-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062]"
            >
              Unlock
            </button>
          </div>
        </form>
      </div>
    );
  }

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(''), 3000);
  };

  const commit = (next: GalleryItem[], msg: string) => {
    setItems(next);
    saveGalleryItems(next);
    notify(msg);
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEditForm = (item: GalleryItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      categoryLabel: item.categoryLabel,
      caption: item.caption,
      src: item.src,
      alt: item.alt,
      aspectClass: item.aspectClass,
    });
    setShowForm(true);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      notify('Please select a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({
          ...prev,
          src: reader.result as string,
          alt: prev.alt || file.name.replace(/\.[^.]+$/, ''),
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.src.trim()) {
      notify('Title and image source are required.');
      return;
    }

    const cleaned: Omit<GalleryItem, 'id'> = {
      ...form,
      title: form.title.trim(),
      categoryLabel: form.categoryLabel.trim() || (form.category === 'henna' ? 'Henna' : 'Makeover'),
      caption: form.caption.trim(),
      alt: form.alt.trim() || form.title.trim(),
      src: form.src.trim(),
    };

    if (editingId) {
      const next = items.map((item) =>
        item.id === editingId ? { ...cleaned, id: editingId } : item
      );
      commit(next, 'Image updated.');
    } else {
      const newItem: GalleryItem = {
        ...cleaned,
        id: `img-${Date.now()}`,
      };
      commit([newItem, ...items], 'Image added.');
    }

    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Remove this image from the gallery?')) return;
    const next = items.filter((item) => item.id !== id);
    commit(next, 'Image removed.');
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const temp = next[index];
    next[index] = next[target];
    next[target] = temp;
    commit(next, 'Gallery order updated.');
  };

  const handleReset = () => {
    if (!window.confirm('Reset gallery back to default images?')) return;
    const defaults = resetGalleryItems();
    setItems(defaults);
    notify('Gallery reset to defaults.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gallery.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported gallery.json.');
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#382A26]">
      <header className="sticky top-0 z-30 border-b border-[#382A26]/12 bg-[#FAF6F0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#382A26]/20 px-3 py-2 text-xs uppercase tracking-[0.16em] text-[#382A26] transition-colors hover:bg-[#E9DCCB]/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Site</span>
            </button>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl">
                {STUDIO_CONFIG.brand.name} — Gallery Admin
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A7062]">
                Add, edit, reorder &amp; remove images
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#382A26]/20 px-3 py-2 text-xs uppercase tracking-[0.14em] transition-colors hover:bg-[#E9DCCB]/40"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Export JSON</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#382A26]/20 px-3 py-2 text-xs uppercase tracking-[0.14em] transition-colors hover:bg-[#E9DCCB]/40"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex cursor-pointer items-center gap-2 bg-[#382A26] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Image</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-[#382A26]/12 bg-[#E9DCCB]/25 px-4 py-3 text-xs text-[#382A26]/85">
          <span>
            Changes are saved automatically in this browser&apos;s local storage and
            reflected immediately in the website gallery.
          </span>
          {statusMessage && (
            <span className="font-medium text-[#382A26]">{statusMessage}</span>
          )}
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 border border-[#382A26]/20 bg-white p-5 sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#382A26]/10 pb-3">
              <h2 className="font-serif text-2xl">
                {editingId ? 'Edit Image' : 'Add New Image'}
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#382A26]/15 hover:bg-[#E9DCCB]/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs uppercase tracking-[0.14em] text-[#8A7062]">
                Title *
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Royal Bridal Mandala"
                  className="mt-1.5 w-full border border-[#382A26]/20 bg-[#FAF6F0] px-3 py-2.5 text-sm normal-case tracking-normal text-[#382A26]"
                />
              </label>

              <label className="block text-xs uppercase tracking-[0.14em] text-[#8A7062]">
                Category
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as EditableCategory })
                  }
                  className="mt-1.5 w-full border border-[#382A26]/20 bg-[#FAF6F0] px-3 py-2.5 text-sm normal-case tracking-normal text-[#382A26]"
                >
                  <option value="henna">Henna</option>
                  <option value="makeovers">Makeovers</option>
                </select>
              </label>

              <label className="block text-xs uppercase tracking-[0.14em] text-[#8A7062]">
                Category Label
                <input
                  type="text"
                  value={form.categoryLabel}
                  onChange={(e) => setForm({ ...form, categoryLabel: e.target.value })}
                  placeholder="e.g. Bridal Henna"
                  className="mt-1.5 w-full border border-[#382A26]/20 bg-[#FAF6F0] px-3 py-2.5 text-sm normal-case tracking-normal text-[#382A26]"
                />
              </label>

              <label className="block text-xs uppercase tracking-[0.14em] text-[#8A7062]">
                Image URL * (or upload below)
                <input
                  type="text"
                  required
                  value={form.src}
                  onChange={(e) => setForm({ ...form, src: e.target.value })}
                  placeholder="/images/gallery-bridal-henna.jpg or https://..."
                  className="mt-1.5 w-full border border-[#382A26]/20 bg-[#FAF6F0] px-3 py-2.5 text-sm normal-case tracking-normal text-[#382A26]"
                />
              </label>

              <div className="sm:col-span-2">
                <label className="inline-flex cursor-pointer items-center gap-2 border border-dashed border-[#382A26]/30 bg-[#FAF6F0] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#382A26] hover:bg-[#E9DCCB]/30">
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>Upload Image From Device</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              <label className="block text-xs uppercase tracking-[0.14em] text-[#8A7062] sm:col-span-2">
                Caption
                <textarea
                  rows={2}
                  value={form.caption}
                  onChange={(e) => setForm({ ...form, caption: e.target.value })}
                  placeholder="Short editorial description..."
                  className="mt-1.5 w-full border border-[#382A26]/20 bg-[#FAF6F0] px-3 py-2.5 text-sm normal-case tracking-normal text-[#382A26]"
                />
              </label>

              <label className="block text-xs uppercase tracking-[0.14em] text-[#8A7062] sm:col-span-2">
                Alt Text (Accessibility)
                <input
                  type="text"
                  value={form.alt}
                  onChange={(e) => setForm({ ...form, alt: e.target.value })}
                  placeholder="Describe the image for screen readers"
                  className="mt-1.5 w-full border border-[#382A26]/20 bg-[#FAF6F0] px-3 py-2.5 text-sm normal-case tracking-normal text-[#382A26]"
                />
              </label>
            </div>

            {form.src && (
              <div className="mt-4 flex items-center gap-4 border-t border-[#382A26]/10 pt-4">
                <img
                  src={form.src}
                  alt={form.alt || 'Preview'}
                  className="h-20 w-20 border border-[#382A26]/15 object-cover"
                />
                <span className="text-xs text-[#8A7062]">Live preview</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="cursor-pointer border border-[#382A26]/20 px-5 py-2.5 text-xs uppercase tracking-[0.16em] hover:bg-[#E9DCCB]/40"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer bg-[#382A26] px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF6F0] hover:bg-[#8A7062]"
              >
                {editingId ? 'Save Changes' : 'Add to Gallery'}
              </button>
            </div>
          </form>
        )}

        {/* Gallery Items List */}
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 border border-[#382A26]/12 bg-white p-4 sm:flex-row sm:items-center"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-24 w-24 shrink-0 border border-[#382A26]/10 object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A7062]">
                    #{idx + 1} · {item.categoryLabel}
                  </span>
                </div>
                <h3 className="mt-1 truncate font-serif text-xl text-[#382A26]">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#382A26]/75">
                  {item.caption}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  aria-label={`Move ${item.title} up`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#382A26]/15 hover:bg-[#E9DCCB]/40 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === items.length - 1}
                  aria-label={`Move ${item.title} down`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#382A26]/15 hover:bg-[#E9DCCB]/40 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openEditForm(item)}
                  aria-label={`Edit ${item.title}`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#382A26]/15 hover:bg-[#E9DCCB]/40"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-red-300 text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
