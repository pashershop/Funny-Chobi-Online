'use client';

import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowUpRight,
  FileText,
  Image as ImageIcon,
  LogOut,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { DashboardStats, Post, PostStatus, PostType } from '@/types/post';
import { formatPostDate, generateSlug, getOptimizedImageUrl } from '@/lib/slug';

interface AdminDashboardClientProps {
  username: string;
  initialPosts: Post[];
  initialStats: DashboardStats;
  storageMode: 'cloudinary' | 'local';
  databaseMode: 'd1' | 'local';
}

export default function AdminDashboardClient({
  username,
  initialPosts,
  initialStats,
  storageMode,
  databaseMode,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [stats, setStats] = useState<DashboardStats>(initialStats);

  // Composer state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postType, setPostType] = useState<PostType>('image');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [slug, setSlug] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePublicId, setImagePublicId] = useState<string | null>(null);

  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [composerError, setComposerError] = useState<string | null>(null);
  const [composerNotice, setComposerNotice] = useState<string | null>(null);

  // List filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<PostType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'all'>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyPostId, setBusyPostId] = useState<string | null>(null);

  const refreshPostsFromServer = async () => {
    const res = await fetch('/api/admin/posts', {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    });
    if (res.status === 401) {
      router.refresh();
      return;
    }
    if (res.ok) {
      const data = (await res.json()) as { posts: Post[]; stats: DashboardStats };
      setPosts(data.posts);
      setStats(data.stats);
    }
  };

  const resetComposer = () => {
    setEditingPostId(null);
    setPostType('image');
    setTitle('');
    setContent('');
    setSlug('');
    setImageUrl('');
    setImagePublicId(null);
    setComposerError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSelectEdit = (post: Post) => {
    setEditingPostId(post.id);
    setPostType(post.post_type);
    setTitle(post.title || '');
    setContent(post.content);
    setSlug(post.slug);
    setImageUrl(post.image_url || '');
    setImagePublicId(post.image_public_id);
    setComposerError(null);
    setComposerNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateSlug = () => {
    const source =
      postType === 'text'
        ? title.trim() || content.trim().slice(0, 48)
        : content.trim().slice(0, 48) || 'funny-chobi';
    setSlug(generateSlug(source, postType));
  };

  const handleImageFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setComposerError(null);
    setComposerNotice(null);
    setUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
        body: formData,
      });

      const data = (await res.json()) as {
        imageUrl?: string;
        imagePublicId?: string | null;
        error?: string;
      };

      if (!res.ok || !data.imageUrl) {
        setComposerError(data.error || 'Image upload failed.');
        return;
      }

      setImageUrl(data.imageUrl);
      setImagePublicId(data.imagePublicId ?? null);
      if (!slug.trim()) {
        const baseName = file.name.replace(/\.[^.]+$/, '');
        setSlug(generateSlug(baseName, 'photo'));
      }
      setComposerNotice('Image uploaded and ready.');
    } catch {
      setComposerError('Network error while uploading image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const submitPost = async (targetStatus: PostStatus) => {
    setComposerError(null);
    setComposerNotice(null);

    if (postType === 'image' && !imageUrl.trim()) {
      setComposerError('Please upload an image before saving an image post.');
      return;
    }
    if (postType === 'text' && !content.trim()) {
      setComposerError('Please enter text content for this post.');
      return;
    }

    setSavingPost(true);
    try {
      const payload = {
        post_type: postType,
        title: postType === 'text' ? title.trim() || null : null,
        content: content.trim(),
        slug: slug.trim() || undefined,
        image_url: postType === 'image' ? imageUrl.trim() : null,
        image_public_id: postType === 'image' ? imagePublicId : null,
        status: targetStatus,
      };

      const isEditing = Boolean(editingPostId);
      const url = isEditing ? `/api/admin/posts/${editingPostId}` : '/api/admin/posts';
      const method = isEditing ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { post?: Post; error?: string };
      if (!res.ok || !data.post) {
        setComposerError(data.error || 'Could not save post.');
        return;
      }

      await refreshPostsFromServer();
      resetComposer();
      setComposerNotice(
        targetStatus === 'published'
          ? isEditing
            ? 'Post updated and published.'
            : 'Post published to Funny Chobi.'
          : isEditing
            ? 'Draft updated.'
            : 'Saved as draft.'
      );
    } catch {
      setComposerError('Network error while saving post.');
    } finally {
      setSavingPost(false);
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submitPost('published');
  };

  const handleToggleStatus = async (post: Post) => {
    const nextStatus: PostStatus = post.status === 'published' ? 'draft' : 'published';
    setBusyPostId(post.id);
    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        await refreshPostsFromServer();
      }
    } finally {
      setBusyPostId(null);
    }
  };

  const handleDeletePost = async (id: string) => {
    setBusyPostId(id);
    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method: 'DELETE',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      });
      if (res.ok) {
        if (editingPostId === id) resetComposer();
        setConfirmDeleteId(null);
        await refreshPostsFromServer();
      }
    } finally {
      setBusyPostId(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    });
    router.refresh();
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      if (typeFilter !== 'all' && p.post_type !== typeFilter) return false;
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (q) {
        const hitTitle = (p.title || '').toLowerCase().includes(q);
        const hitContent = p.content.toLowerCase().includes(q);
        const hitSlug = p.slug.toLowerCase().includes(q);
        if (!hitTitle && !hitContent && !hitSlug) return false;
      }
      return true;
    });
  }, [posts, searchQuery, typeFilter, statusFilter]);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="font-display text-base font-bold tracking-tight text-neutral-950 whitespace-nowrap hover:underline"
            >
              Funny Chobi
            </Link>
            <span className="text-neutral-300" aria-hidden="true">
              /
            </span>
            <span className="truncate text-sm font-medium text-neutral-600">
              Admin Studio
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden text-xs text-neutral-500 md:inline">
              {username} · {databaseMode === 'd1' ? 'Cloudflare D1' : 'Local Preview DB'} ·{' '}
              {storageMode === 'cloudinary' ? 'Cloudinary' : 'Local Media'}
            </span>

            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-md border border-neutral-300 bg-white px-3 text-xs font-semibold text-neutral-900 hover:bg-neutral-100"
            >
              <span>View Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-md border border-neutral-950 bg-neutral-950 px-3 text-xs font-semibold text-white hover:bg-neutral-800"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
        {/* Overview Metrics Grid */}
        <section aria-label="Dashboard Overview">
          <div className="grid grid-cols-2 divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-white sm:grid-cols-5 sm:divide-x sm:divide-y-0">
            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-neutral-500">Total posts</p>
              <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-neutral-950">
                {stats.totalPosts}
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-neutral-500">Published</p>
              <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-neutral-950">
                {stats.publishedPosts}
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-neutral-500">Drafts</p>
              <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-neutral-950">
                {stats.draftPosts}
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-neutral-500">Image posts</p>
              <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-neutral-950">
                {stats.imagePosts}
              </p>
            </div>
            <div className="col-span-2 p-4 sm:col-span-1 sm:p-5">
              <p className="text-xs font-medium text-neutral-500">Text posts</p>
              <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-neutral-950">
                {stats.textPosts}
              </p>
            </div>
          </div>
        </section>

        {/* Main Workspace: Composer + Post Manager */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[420px_1fr] lg:items-start">
          {/* Left: Create / Edit Post */}
          <section
            aria-label="Post Composer"
            className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <h1 className="font-display text-lg font-bold tracking-tight text-neutral-950">
                {editingPostId ? 'Edit Post' : 'Create Post'}
              </h1>
              {editingPostId && (
                <button
                  type="button"
                  onClick={resetComposer}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-neutral-300 px-2.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Cancel Edit</span>
                </button>
              )}
            </div>

            {/* Post Type Segmented Switch */}
            <div
              role="tablist"
              aria-label="Post Type"
              className="mt-4 grid grid-cols-2 gap-1 rounded-lg bg-neutral-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={postType === 'image'}
                onClick={() => {
                  setPostType('image');
                  setComposerError(null);
                }}
                className={`flex min-h-[40px] items-center justify-center gap-2 rounded-md text-xs font-semibold transition-colors ${
                  postType === 'image'
                    ? 'bg-white text-neutral-950 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                <ImageIcon className="h-4 w-4" aria-hidden="true" />
                <span>Image Post</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={postType === 'text'}
                onClick={() => {
                  setPostType('text');
                  setComposerError(null);
                }}
                className={`flex min-h-[40px] items-center justify-center gap-2 rounded-md text-xs font-semibold transition-colors ${
                  postType === 'text'
                    ? 'bg-white text-neutral-950 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Text Post</span>
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
              {postType === 'image' ? (
                <>
                  {/* Image Uploader & Preview */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-800">
                      Image File
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleImageFileChange}
                      className="sr-only"
                      id="post-image-file"
                    />

                    {imageUrl ? (
                      <div className="mt-2 space-y-2">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
                          <Image
                            src={getOptimizedImageUrl(imageUrl, 900)}
                            alt="Uploaded preview"
                            fill
                            sizes="400px"
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor="post-image-file"
                            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 text-xs font-semibold text-neutral-900 hover:bg-neutral-100"
                          >
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{uploadingImage ? 'Uploading…' : 'Replace Image'}</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setImageUrl('');
                              setImagePublicId(null);
                            }}
                            className="inline-flex min-h-[38px] items-center rounded-md px-2.5 text-xs font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                          >
                            Clear
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label
                        htmlFor="post-image-file"
                        className="mt-2 flex min-h-[150px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-neutral-300 bg-neutral-50 px-4 py-6 text-center transition-colors hover:border-neutral-950 hover:bg-neutral-100"
                      >
                        <Upload className="h-5 w-5 text-neutral-700" aria-hidden="true" />
                        <span className="text-xs font-semibold text-neutral-900">
                          {uploadingImage ? 'Uploading image…' : 'Click to upload image'}
                        </span>
                        <span className="text-[11px] text-neutral-500">
                          JPEG, PNG, WebP, or GIF up to 5 MB
                        </span>
                      </label>
                    )}
                  </div>

                  {/* Caption */}
                  <div>
                    <label
                      htmlFor="image-caption"
                      className="block text-xs font-semibold text-neutral-800"
                    >
                      Caption
                    </label>
                    <textarea
                      id="image-caption"
                      rows={3}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write a punchy caption for this image…"
                      className="mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Optional Title */}
                  <div>
                    <label
                      htmlFor="text-title"
                      className="block text-xs font-semibold text-neutral-800"
                    >
                      Title (optional)
                    </label>
                    <input
                      id="text-title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Optional headline…"
                      className="mt-1.5 block min-h-[42px] w-full rounded-md border border-neutral-300 bg-white px-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                    />
                  </div>

                  {/* Text Post Body */}
                  <div>
                    <label
                      htmlFor="text-content"
                      className="block text-xs font-semibold text-neutral-800"
                    >
                      Text Content
                    </label>
                    <textarea
                      id="text-content"
                      rows={6}
                      required
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write your joke, observation, or two-liner…"
                      className="mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm leading-relaxed text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                    />
                  </div>
                </>
              )}

              {/* Slug Input + Generator */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="post-slug"
                    className="block text-xs font-semibold text-neutral-800"
                  >
                    URL Slug
                  </label>
                  <button
                    type="button"
                    onClick={handleGenerateSlug}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-neutral-950 hover:underline"
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Generate Slug</span>
                  </button>
                </div>
                <div className="mt-1.5 flex items-center rounded-md border border-neutral-300 bg-white focus-within:border-neutral-950">
                  <span className="pl-3 font-mono text-xs text-neutral-400">/post/</span>
                  <input
                    id="post-slug"
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="auto-generated-from-post"
                    className="min-h-[40px] w-full bg-transparent px-1.5 font-mono text-xs text-neutral-950 placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
              </div>

              {composerError && (
                <p
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
                >
                  {composerError}
                </p>
              )}

              {composerNotice && (
                <p
                  role="status"
                  className="rounded-md border border-neutral-200 bg-neutral-100 px-3 py-2 text-xs font-medium text-neutral-900"
                >
                  {composerNotice}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={savingPost || uploadingImage}
                  onClick={() => submitPost('draft')}
                  className="flex min-h-[44px] items-center justify-center rounded-md border border-neutral-300 bg-white px-3 text-xs font-semibold text-neutral-950 transition-colors hover:bg-neutral-100 disabled:opacity-60"
                >
                  Save as Draft
                </button>
                <button
                  type="submit"
                  disabled={savingPost || uploadingImage}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-neutral-950 px-3 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{editingPostId ? 'Publish Changes' : 'Publish'}</span>
                </button>
              </div>
            </form>
          </section>

          {/* Right: Post Management */}
          <section
            aria-label="Manage Posts"
            className="rounded-xl border border-neutral-200 bg-white"
          >
            <div className="border-b border-neutral-200 p-5 sm:px-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-display text-lg font-bold tracking-tight text-neutral-950">
                  All Posts
                </h2>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Type filter */}
                  <div className="flex items-center rounded-lg bg-neutral-100 p-1 text-xs">
                    {(['all', 'image', 'text'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTypeFilter(t)}
                        className={`min-h-[32px] rounded-md px-2.5 font-semibold capitalize transition-colors ${
                          typeFilter === t
                            ? 'bg-white text-neutral-950 shadow-xs'
                            : 'text-neutral-600 hover:text-neutral-950'
                        }`}
                      >
                        {t === 'all' ? 'All' : t === 'image' ? 'Images' : 'Text'}
                      </button>
                    ))}
                  </div>

                  {/* Status filter */}
                  <div className="flex items-center rounded-lg bg-neutral-100 p-1 text-xs">
                    {(['all', 'published', 'draft'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatusFilter(s)}
                        className={`min-h-[32px] rounded-md px-2.5 font-semibold capitalize transition-colors ${
                          statusFilter === s
                            ? 'bg-white text-neutral-950 shadow-xs'
                            : 'text-neutral-600 hover:text-neutral-950'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Search bar */}
              <div className="relative mt-4">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by caption, title, or slug…"
                  className="min-h-[42px] w-full rounded-md border border-neutral-300 bg-white pl-9 pr-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                />
              </div>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-sm font-semibold text-neutral-900">No matching posts</p>
                <p className="mt-1 text-xs text-neutral-500">
                  Adjust your filters or publish a new post on the left.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-neutral-200">
                {filteredPosts.map((post) => {
                  const isBusy = busyPostId === post.id;
                  const isConfirmingDelete = confirmDeleteId === post.id;

                  return (
                    <li
                      key={post.id}
                      className="flex flex-col gap-4 p-4 transition-colors hover:bg-neutral-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        {post.post_type === 'image' && post.image_url ? (
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
                            <Image
                              src={getOptimizedImageUrl(post.image_url, 200)}
                              alt={post.content.slice(0, 60) || 'Post thumbnail'}
                              fill
                              sizes="56px"
                              className="object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        ) : (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-600">
                            <FileText className="h-5 w-5" aria-hidden="true" />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-neutral-950">
                            {post.title || post.content.slice(0, 72) || '(Untitled image post)'}
                          </p>
                          {post.title && (
                            <p className="mt-0.5 truncate text-xs text-neutral-600">
                              {post.content}
                            </p>
                          )}
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500">
                            <span
                              className={
                                post.status === 'published'
                                  ? 'font-semibold text-neutral-950'
                                  : 'font-medium text-neutral-500'
                              }
                            >
                              {post.status === 'published' ? 'Published' : 'Draft'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{post.post_type === 'image' ? 'Image' : 'Text'}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {formatPostDate(post.published_at || post.created_at)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate font-mono text-[11px] text-neutral-400">
                              /{post.slug}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Row Actions */}
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleSelectEdit(post)}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-neutral-300 bg-white px-2.5 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 disabled:opacity-50"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleStatus(post)}
                          className="inline-flex min-h-[36px] items-center rounded-md border border-neutral-300 bg-white px-2.5 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 disabled:opacity-50"
                        >
                          {post.status === 'published' ? 'Unpublish' : 'Publish'}
                        </button>

                        {post.status === 'published' && (
                          <Link
                            href={`/post/${post.slug}`}
                            target="_blank"
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950"
                          >
                            <span>View</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )}

                        {isConfirmingDelete ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleDeletePost(post.id)}
                              className="inline-flex min-h-[36px] items-center rounded-md bg-red-600 px-2.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="inline-flex min-h-[36px] items-center rounded-md border border-neutral-300 bg-white px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteId(post.id)}
                            aria-label={`Delete post ${post.slug}`}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-700 hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
