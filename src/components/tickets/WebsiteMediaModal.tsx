'use client'

import { useCallback, useEffect, useState } from 'react'
import { compressTicketImage } from '@/lib/tickets/compress-image'
import type { SiteMediaItem, SiteMediaSection } from '@/lib/site-media'
import { CloseIcon, SERIF_FONT_STYLE } from './TicketBadges'
import EventBannerManagerTab from './EventBannerManagerTab'

type ModalTab = SiteMediaSection | 'event_banners'

export default function WebsiteMediaModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [tab, setTab] = useState<ModalTab>('customer_photo')
  const [bannerCount, setBannerCount] = useState<number>(0)
  const [items, setItems] = useState<SiteMediaItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Upload form
  const [title, setTitle] = useState('')
  const [titleMy, setTitleMy] = useState('')
  const [caption, setCaption] = useState('')
  const [captionMy, setCaptionMy] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  // Inline edit / delete state
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editCaption, setEditCaption] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const fetchMedia = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/site-media/admin', { cache: 'no-store' })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Could not load website media.')
        return
      }
      setItems(data.items || [])
    } catch {
      setError('Network error while loading website media.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (open) {
      fetchMedia()
      setError('')
      setSuccess('')
    }
  }, [open, fetchMedia])

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  if (!open) return null

  const filtered = items
    .filter((i) => i.section === tab)
    .sort((a, b) => a.sortOrder - b.sortOrder)

  const photoCount = items.filter((i) => i.section === 'customer_photo').length
  const logoCount = items.filter((i) => i.section === 'customer_logo').length

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setSelectedFile(file)
    setPreviewUrl(file ? URL.createObjectURL(file) : null)
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (uploading || !selectedFile || !title.trim()) return
    setUploading(true)
    setError('')
    setSuccess('')

    try {
      // Compress customer photos; keep logos in original format (preserves crisp PNG transparency)
      const fileToUpload =
        tab === 'customer_photo'
          ? await compressTicketImage(selectedFile)
          : selectedFile

      const form = new FormData()
      form.append('file', fileToUpload)
      form.append('section', tab)
      form.append('title', title.trim())
      form.append('titleMy', titleMy.trim())
      form.append('caption', caption.trim())
      form.append('captionMy', captionMy.trim())

      const res = await fetch('/api/site-media/admin', {
        method: 'POST',
        body: form,
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Upload failed.')
        return
      }

      setSuccess(
        tab === 'customer_photo'
          ? 'Customer photo published to live website.'
          : 'Customer logo published to live website.'
      )
      setTitle('')
      setTitleMy('')
      setCaption('')
      setCaptionMy('')
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setSelectedFile(null)
      setPreviewUrl(null)
      await fetchMedia()
    } catch {
      setError('Network error while uploading.')
    } finally {
      setUploading(false)
    }
  }

  const handleToggleActive = async (item: SiteMediaItem) => {
    setBusyId(item.id)
    setError('')
    try {
      const res = await fetch(`/api/site-media/admin/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: !item.active }),
      })
      if (res.ok) {
        await fetchMedia()
      }
    } finally {
      setBusyId(null)
    }
  }

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction
    if (targetIdx < 0 || targetIdx >= filtered.length) return
    const current = filtered[index]
    const sibling = filtered[targetIdx]
    setBusyId(current.id)
    try {
      await Promise.all([
        fetch(`/api/site-media/admin/${current.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sortOrder: targetIdx }),
        }),
        fetch(`/api/site-media/admin/${sibling.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sortOrder: index }),
        }),
      ])
      await fetchMedia()
    } finally {
      setBusyId(null)
    }
  }

  const handleSaveEdit = async (item: SiteMediaItem) => {
    if (!editTitle.trim()) return
    setBusyId(item.id)
    setError('')
    try {
      const res = await fetch(`/api/site-media/admin/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: editTitle.trim(),
          caption: editCaption.trim(),
        }),
      })
      if (res.ok) {
        setEditingId(null)
        setSuccess('Updated media details.')
        await fetchMedia()
      }
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (id: string) => {
    setBusyId(id)
    setError('')
    try {
      const res = await fetch(`/api/site-media/admin/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setConfirmDeleteId(null)
        setSuccess('Item removed from website.')
        await fetchMedia()
      }
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={SERIF_FONT_STYLE}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B1220]/70 p-4"
    >
      <div className="flex max-h-[90dvh] w-full max-w-3xl flex-col border border-[#CBD5E1] bg-white p-6 shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#D8DFE6] pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
              Admin Website Manager
            </p>
            <h2 className="text-xl font-bold text-[#0B1220]">
              Website Media &amp; Event Banners
            </h2>
            <p className="text-xs text-[#52606D]">
              Manage customer photos, partner logos, and rolling event banners. Updates appear live on the website immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-[#52606D] hover:text-[#0B1220]"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="mt-3 flex shrink-0 items-center gap-2 border-b border-[#E2E8F0] pb-2">
          <button
            type="button"
            onClick={() => {
              setTab('customer_photo')
              setError('')
              setSuccess('')
            }}
            className={`border px-3 py-1.5 text-xs font-semibold ${
              tab === 'customer_photo'
                ? 'border-[#0B1220] bg-[#0B1220] text-[#67E8F9]'
                : 'border-[#CBD5E1] bg-white text-[#52606D] hover:text-[#0B1220]'
            }`}
          >
            Customer Photos ({photoCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('customer_logo')
              setError('')
              setSuccess('')
            }}
            className={`border px-3 py-1.5 text-xs font-semibold ${
              tab === 'customer_logo'
                ? 'border-[#0B1220] bg-[#0B1220] text-[#67E8F9]'
                : 'border-[#CBD5E1] bg-white text-[#52606D] hover:text-[#0B1220]'
            }`}
          >
            Customer Logos ({logoCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('event_banners')
              setError('')
              setSuccess('')
            }}
            className={`border px-3 py-1.5 text-xs font-semibold ${
              tab === 'event_banners'
                ? 'border-[#0B1220] bg-[#0B1220] text-[#67E8F9]'
                : 'border-[#CBD5E1] bg-white text-[#52606D] hover:text-[#0B1220]'
            }`}
          >
            Event Banners{bannerCount > 0 ? ` (${bannerCount})` : ''}
          </button>
        </div>

        {tab === 'event_banners' ? (
          <EventBannerManagerTab onCountChange={setBannerCount} />
        ) : (
          <>

        {error && (
          <div className="mt-3 shrink-0 border border-[#DC2626]/40 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
            {error}
          </div>
        )}
        {success && (
          <div className="mt-3 shrink-0 border border-[#059669]/40 bg-[#ECFDF5] px-3 py-2 text-xs text-[#065F46]">
            {success}
          </div>
        )}

        {/* Upload Form */}
        <form
          onSubmit={handleUpload}
          className="mt-3 grid shrink-0 grid-cols-1 gap-3 border border-[#D8DFE6] bg-[#F4F9FC] p-4 sm:grid-cols-2"
        >
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#52606D]">
              {tab === 'customer_logo' ? 'Company / Brand Name *' : 'Photo Title (EN) *'}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={tab === 'customer_logo' ? 'e.g. Unity Fitness' : 'e.g. My Dentist'}
              className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1220]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#52606D]">
              {tab === 'customer_logo' ? 'Logo File (PNG / WebP / JPG) *' : 'Photo File (JPG / PNG / WebP) *'}
            </label>
            <input
              type="file"
              required
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFilePick}
              className="w-full border border-[#CBD5E1] bg-white px-2 py-1 text-xs text-[#0B1220]"
            />
          </div>

          {tab === 'customer_photo' && (
            <>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#52606D]">
                  Caption (EN)
                </label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g. Premium Dental Center"
                  className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1220]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#52606D]">
                  Caption (Burmese, optional)
                </label>
                <input
                  type="text"
                  value={captionMy}
                  onChange={(e) => setCaptionMy(e.target.value)}
                  placeholder="Optional Burmese caption"
                  className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1220]"
                />
              </div>
            </>
          )}

          <div className="flex items-center justify-between gap-3 sm:col-span-2">
            <div className="flex items-center gap-2">
              {previewUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="h-10 w-14 border border-[#CBD5E1] bg-white object-contain p-0.5"
                />
              )}
              <span className="text-[11px] text-[#52606D]">
                {tab === 'customer_logo'
                  ? 'Transparent PNG recommended (max 5 MB). Permanent storage.'
                  : 'Auto-optimized for fast loading (max 5 MB). Permanent storage.'}
              </span>
            </div>
            <button
              type="submit"
              disabled={uploading || !selectedFile || !title.trim()}
              className="shrink-0 bg-[#0B1220] px-4 py-1.5 text-xs font-semibold text-[#67E8F9] hover:bg-[#132238] disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Upload & Publish'}
            </button>
          </div>
        </form>

        {/* Live List */}
        <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
            {tab === 'customer_photo'
              ? `Published Customer Photos (${filtered.length})`
              : `Published Customer Logos (${filtered.length})`}
          </p>

          {loading ? (
            <p className="py-6 text-center text-xs text-[#52606D]">Loading media...</p>
          ) : filtered.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#52606D]">
              No items in this section yet. Upload one above.
            </p>
          ) : (
            <div className="divide-y divide-[#E2E8F0] border border-[#D8DFE6]">
              {filtered.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 text-xs ${
                    item.active ? 'bg-white' : 'bg-[#F8FAFC] opacity-65'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className={`h-12 w-16 shrink-0 border border-[#E2E8F0] bg-[#F8FAFC] ${
                        tab === 'customer_logo' ? 'object-contain p-1' : 'object-cover'
                      }`}
                    />
                    {editingId === item.id ? (
                      <div className="flex flex-1 flex-wrap items-center gap-1.5">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="min-w-[140px] flex-1 border border-[#38BDF8] bg-white px-2 py-1 text-xs"
                        />
                        {tab === 'customer_photo' && (
                          <input
                            type="text"
                            value={editCaption}
                            onChange={(e) => setEditCaption(e.target.value)}
                            placeholder="Caption"
                            className="min-w-[140px] flex-1 border border-[#CBD5E1] bg-white px-2 py-1 text-xs"
                          />
                        )}
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() => handleSaveEdit(item)}
                          className="bg-[#0B1220] px-2.5 py-1 text-[11px] font-semibold text-[#67E8F9]"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] text-[#52606D]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="min-w-0">
                        <p className="truncate font-bold text-[#0B1220]">
                          {item.title}
                          {!item.active && (
                            <span className="ml-2 border border-[#CBD5E1] bg-white px-1.5 py-0.5 text-[10px] font-normal uppercase text-[#64748B]">
                              Hidden
                            </span>
                          )}
                        </p>
                        {item.caption && (
                          <p className="truncate text-[11px] text-[#52606D]">{item.caption}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {editingId !== item.id && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        disabled={idx === 0 || busyId === item.id}
                        onClick={() => handleMove(idx, -1)}
                        className="border border-[#CBD5E1] bg-white px-2 py-0.5 text-[11px] text-[#0B1220] hover:border-[#38BDF8] disabled:opacity-40"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={idx === filtered.length - 1 || busyId === item.id}
                        onClick={() => handleMove(idx, 1)}
                        className="border border-[#CBD5E1] bg-white px-2 py-0.5 text-[11px] text-[#0B1220] hover:border-[#38BDF8] disabled:opacity-40"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item.id)
                          setEditTitle(item.title)
                          setEditCaption(item.caption)
                        }}
                        className="border border-[#CBD5E1] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0B1220] hover:border-[#38BDF8]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleToggleActive(item)}
                        className="border border-[#CBD5E1] bg-white px-2 py-0.5 text-[11px] text-[#52606D] hover:border-[#0B1220]"
                      >
                        {item.active ? 'Hide' : 'Show'}
                      </button>
                      {confirmDeleteId === item.id ? (
                        <>
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => handleDelete(item.id)}
                            className="bg-[#991B1B] px-2 py-0.5 text-[11px] font-semibold text-white"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="border border-[#CBD5E1] bg-white px-2 py-0.5 text-[11px] text-[#52606D]"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="border border-[#DC2626]/40 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
          </>
        )}
      </div>
    </div>
  )
}
