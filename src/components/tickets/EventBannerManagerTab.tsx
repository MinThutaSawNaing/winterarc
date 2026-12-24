'use client'

import { useCallback, useEffect, useState } from 'react'
import { RollingBannerStrip } from '@/components/EventBanner'
import {
  buildBannerBackground,
  EVENT_BANNER_PRESETS,
  parseBgColors,
  PIXEL_FONT_OPTIONS,
  QUICK_BANNER_EMOJIS,
  type EventBannerItem,
  type PixelFontKey,
} from '@/lib/event-banners'

export default function EventBannerManagerTab({
  onCountChange,
}: {
  onCountChange?: (count: number) => void
}) {
  const [banners, setBanners] = useState<EventBannerItem[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Form state (used for both Create and Edit)
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [textMy, setTextMy] = useState('')
  const [useGradient, setUseGradient] = useState(true)
  const [bgColor1, setBgColor1] = useState('#0B1220')
  const [bgColor2, setBgColor2] = useState('#1D4ED8')
  const [bgColor3, setBgColor3] = useState('#0E7490')
  const [textColor, setTextColor] = useState('#67E8F9')
  const [pixelFont, setPixelFont] = useState<PixelFontKey>('press_start')
  const [speedSeconds, setSpeedSeconds] = useState(22)
  const [linkUrl, setLinkUrl] = useState('')
  const [active, setActive] = useState(true)
  const [iconFile, setIconFile] = useState<File | null>(null)
  const [iconPreviewUrl, setIconPreviewUrl] = useState<string>('')
  const [existingIconUrl, setExistingIconUrl] = useState<string>('')
  const [removeIcon, setRemoveIcon] = useState(false)

  const composedBgColor = useGradient
    ? `${bgColor1},${bgColor2},${bgColor3}`
    : bgColor1

  const fetchBanners = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/event-banners/admin', { cache: 'no-store' })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Could not load event banners.')
        return
      }
      const list: EventBannerItem[] = data.banners || []
      setBanners(list)
      onCountChange?.(list.length)
    } catch {
      setError('Network error while loading event banners.')
    } finally {
      setLoading(false)
    }
  }, [onCountChange])

  useEffect(() => {
    fetchBanners()
  }, [fetchBanners])

  useEffect(() => {
    return () => {
      if (iconPreviewUrl && iconPreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(iconPreviewUrl)
      }
    }
  }, [iconPreviewUrl])

  const applyBgSpec = (spec: string) => {
    const parts = parseBgColors(spec)
    if (parts.length >= 2) {
      setUseGradient(true)
      setBgColor1(parts[0])
      setBgColor2(parts[1])
      setBgColor3(parts[2] || parts[1])
    } else {
      setUseGradient(false)
      setBgColor1(parts[0] || '#0B1220')
    }
  }

  const resetForm = () => {
    setEditingBannerId(null)
    setName('')
    setText('')
    setTextMy('')
    setUseGradient(true)
    setBgColor1('#0B1220')
    setBgColor2('#1D4ED8')
    setBgColor3('#0E7490')
    setTextColor('#67E8F9')
    setPixelFont('press_start')
    setSpeedSeconds(22)
    setLinkUrl('')
    setActive(true)
    setIconFile(null)
    if (iconPreviewUrl && iconPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(iconPreviewUrl)
    }
    setIconPreviewUrl('')
    setExistingIconUrl('')
    setRemoveIcon(false)
  }

  const applyPreset = (preset: (typeof EVENT_BANNER_PRESETS)[number]) => {
    setName(preset.name)
    setText(preset.text)
    applyBgSpec(preset.bgColor)
    setTextColor(preset.textColor)
    setPixelFont(preset.pixelFont)
    setSpeedSeconds(preset.speedSeconds)
    setError('')
  }

  const loadForEdit = (b: EventBannerItem) => {
    setEditingBannerId(b.id)
    setName(b.name)
    setText(b.text)
    setTextMy(b.textMy)
    applyBgSpec(b.bgColor)
    setTextColor(b.textColor)
    setPixelFont(b.pixelFont)
    setSpeedSeconds(b.speedSeconds)
    setLinkUrl(b.linkUrl)
    setActive(b.active)
    setIconFile(null)
    if (iconPreviewUrl && iconPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(iconPreviewUrl)
    }
    setIconPreviewUrl('')
    setExistingIconUrl(b.iconUrl)
    setRemoveIcon(false)
    setError('')
    setSuccess('')
  }

  const handleIconPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    if (iconPreviewUrl && iconPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(iconPreviewUrl)
    }
    setIconFile(file)
    setRemoveIcon(false)
    setIconPreviewUrl(file ? URL.createObjectURL(file) : '')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (saving || !name.trim() || !text.trim()) return
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const form = new FormData()
      form.append('name', name.trim())
      form.append('text', text.trim())
      form.append('textMy', textMy.trim())
      form.append('bgColor', composedBgColor)
      form.append('textColor', textColor)
      form.append('pixelFont', pixelFont)
      form.append('speedSeconds', String(speedSeconds))
      form.append('linkUrl', linkUrl.trim())
      form.append('active', String(active))
      if (iconFile) {
        form.append('icon', iconFile)
      }
      if (removeIcon) {
        form.append('removeIcon', 'true')
      }

      const url = editingBannerId
        ? `/api/event-banners/admin/${editingBannerId}`
        : '/api/event-banners/admin'
      const method = editingBannerId ? 'PATCH' : 'POST'

      const res = await fetch(url, { method, body: form })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Could not save event banner.')
        return
      }

      setSuccess(
        editingBannerId
          ? 'Event banner updated on live website.'
          : 'Event banner created.'
      )
      resetForm()
      await fetchBanners()
    } catch {
      setError('Network error while saving event banner.')
    } finally {
      setSaving(false)
    }
  }

  const handleToggleActive = async (b: EventBannerItem) => {
    setBusyId(b.id)
    setError('')
    setSuccess('')
    try {
      const res = await fetch(`/api/event-banners/admin/${b.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: !b.active }),
      })
      if (res.ok) {
        setSuccess(
          !b.active
            ? `"${b.name}" is now LIVE on the website.`
            : `"${b.name}" turned off.`
        )
        await fetchBanners()
      }
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (id: string) => {
    setBusyId(id)
    setError('')
    try {
      const res = await fetch(`/api/event-banners/admin/${id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        if (editingBannerId === id) resetForm()
        setConfirmDeleteId(null)
        setSuccess('Event banner deleted.')
        await fetchBanners()
      }
    } finally {
      setBusyId(null)
    }
  }

  const liveIconPreview = iconPreviewUrl || (!removeIcon ? existingIconUrl : '')

  return (
    <div className="mt-3 flex min-h-0 flex-1 flex-col overflow-y-auto pr-0.5">
      {error && (
        <div className="mb-3 shrink-0 border border-[#DC2626]/40 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-3 shrink-0 border border-[#059669]/40 bg-[#ECFDF5] px-3 py-2 text-xs text-[#065F46]">
          {success}
        </div>
      )}

      {/* Live Rolling Preview */}
      <div className="mb-3 shrink-0 border border-[#CBD5E1]">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
          <span>Live Rolling Banner Preview</span>
          <span>Hover to pause</span>
        </div>
        <RollingBannerStrip
          text={text || 'HAPPY HOLIDAYS FROM WINTER ARC MYANMAR!'}
          bgColor={composedBgColor}
          textColor={textColor}
          pixelFont={pixelFont}
          speedSeconds={speedSeconds}
          iconUrl={liveIconPreview || undefined}
          compact
        />
      </div>

      {/* Quick Presets */}
      <div className="mb-3 flex shrink-0 flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-semibold text-[#52606D]">Presets:</span>
        {EVENT_BANNER_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => applyPreset(preset)}
            className="border border-[#CBD5E1] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0B1220] hover:border-[#38BDF8] hover:bg-[#F0F9FF]"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Create / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="grid shrink-0 grid-cols-1 gap-3 border border-[#D8DFE6] bg-[#F4F9FC] p-4 sm:grid-cols-2"
      >
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#52606D]">
            Event Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Merry Christmas 2026"
            className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1220]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#52606D]">
            Pixelated Font
          </label>
          <select
            value={pixelFont}
            onChange={(e) => setPixelFont(e.target.value as PixelFontKey)}
            className="w-full border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#0B1220]"
          >
            {(Object.keys(PIXEL_FONT_OPTIONS) as PixelFontKey[]).map((key) => (
              <option key={key} value={key}>
                {PIXEL_FONT_OPTIONS[key].label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-semibold text-[#52606D]">
              Rolling Text (EN — Emojis Supported) *
            </label>
            <div className="flex flex-wrap items-center gap-1">
              {QUICK_BANNER_EMOJIS.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setText((prev) => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${em} `)}
                  title={`Insert ${em}`}
                  className="border border-[#CBD5E1] bg-white px-1.5 py-0.5 text-xs hover:border-[#38BDF8]"
                >
                  {em}
                </button>
              ))}
            </div>
          </div>
          <input
            type="text"
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="MERRY CHRISTMAS & HAPPY NEW YEAR FROM WINTER ARC MYANMAR!"
            className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1220]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#52606D]">
            Rolling Text (Burmese, optional)
          </label>
          <input
            type="text"
            value={textMy}
            onChange={(e) => setTextMy(e.target.value)}
            placeholder="Optional Burmese announcement"
            className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1220]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#52606D]">
            Optional Click Link URL
          </label>
          <input
            type="text"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="e.g. /services or https://..."
            className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1220]"
          />
        </div>

        {/* Background (Solid or 3-Color Gradient) & Font Color */}
        <div className="sm:col-span-2">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#52606D]">
              Background Colors
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setUseGradient(false)}
                className={`border px-2 py-0.5 text-[11px] font-semibold ${
                  !useGradient
                    ? 'border-[#0B1220] bg-[#0B1220] text-[#67E8F9]'
                    : 'border-[#CBD5E1] bg-white text-[#52606D]'
                }`}
              >
                Solid
              </button>
              <button
                type="button"
                onClick={() => setUseGradient(true)}
                className={`border px-2 py-0.5 text-[11px] font-semibold ${
                  useGradient
                    ? 'border-[#0B1220] bg-[#0B1220] text-[#67E8F9]'
                    : 'border-[#CBD5E1] bg-white text-[#52606D]'
                }`}
              >
                3-Color Gradient
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div>
              <label className="mb-0.5 block text-[11px] text-[#52606D]">
                {useGradient ? 'Color 1 (Left)' : 'Background'}
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="color"
                  value={bgColor1}
                  onChange={(e) => setBgColor1(e.target.value.toUpperCase())}
                  className="h-7 w-8 shrink-0 cursor-pointer border border-[#CBD5E1] bg-white p-0.5"
                />
                <input
                  type="text"
                  value={bgColor1}
                  onChange={(e) => setBgColor1(e.target.value.toUpperCase())}
                  maxLength={7}
                  className="w-full border border-[#CBD5E1] bg-white px-1.5 py-1 font-mono text-[11px] text-[#0B1220]"
                />
              </div>
            </div>

            {useGradient && (
              <>
                <div>
                  <label className="mb-0.5 block text-[11px] text-[#52606D]">
                    Color 2 (Center)
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      type="color"
                      value={bgColor2}
                      onChange={(e) => setBgColor2(e.target.value.toUpperCase())}
                      className="h-7 w-8 shrink-0 cursor-pointer border border-[#CBD5E1] bg-white p-0.5"
                    />
                    <input
                      type="text"
                      value={bgColor2}
                      onChange={(e) => setBgColor2(e.target.value.toUpperCase())}
                      maxLength={7}
                      className="w-full border border-[#CBD5E1] bg-white px-1.5 py-1 font-mono text-[11px] text-[#0B1220]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-0.5 block text-[11px] text-[#52606D]">
                    Color 3 (Right)
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      type="color"
                      value={bgColor3}
                      onChange={(e) => setBgColor3(e.target.value.toUpperCase())}
                      className="h-7 w-8 shrink-0 cursor-pointer border border-[#CBD5E1] bg-white p-0.5"
                    />
                    <input
                      type="text"
                      value={bgColor3}
                      onChange={(e) => setBgColor3(e.target.value.toUpperCase())}
                      maxLength={7}
                      className="w-full border border-[#CBD5E1] bg-white px-1.5 py-1 font-mono text-[11px] text-[#0B1220]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="mb-0.5 block text-[11px] text-[#52606D]">
                Font Color
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value.toUpperCase())}
                  className="h-7 w-8 shrink-0 cursor-pointer border border-[#CBD5E1] bg-white p-0.5"
                />
                <input
                  type="text"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value.toUpperCase())}
                  maxLength={7}
                  className="w-full border border-[#CBD5E1] bg-white px-1.5 py-1 font-mono text-[11px] text-[#0B1220]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="sm:col-span-2">
          <div className="mb-1 flex items-center justify-between text-xs font-semibold text-[#52606D]">
            <label htmlFor="banner-speed-range">Rolling Speed</label>
            <span className="font-mono text-[11px] text-[#0284C7]">
              {speedSeconds}s / loop
            </span>
          </div>
          <input
            id="banner-speed-range"
            type="range"
            min={8}
            max={45}
            value={speedSeconds}
            onChange={(e) => setSpeedSeconds(Number(e.target.value))}
            className="w-full accent-[#0B1220]"
          />
          <div className="flex justify-between text-[10px] text-[#64748B]">
            <span>Fast (8s)</span>
            <span>Medium (22s)</span>
            <span>Slow (45s)</span>
          </div>
        </div>

        {/* PNG Sticker / Icon Upload */}
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-[#52606D]">
            Banner PNG Icon / Sticker (optional, transparent PNG recommended)
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="file"
              accept="image/png,image/webp,image/gif,image/jpeg"
              onChange={handleIconPick}
              className="min-w-[200px] flex-1 border border-[#CBD5E1] bg-white px-2 py-1 text-xs text-[#0B1220]"
            />
            {liveIconPreview && (
              <div className="flex items-center gap-2 border border-[#CBD5E1] bg-white px-2 py-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={liveIconPreview}
                  alt="Banner PNG"
                  className="h-6 w-6 object-contain"
                />
                <button
                  type="button"
                  onClick={() => {
                    setIconFile(null)
                    if (iconPreviewUrl && iconPreviewUrl.startsWith('blob:')) {
                      URL.revokeObjectURL(iconPreviewUrl)
                    }
                    setIconPreviewUrl('')
                    setRemoveIcon(true)
                  }}
                  className="text-[11px] font-semibold text-[#991B1B] underline"
                >
                  Remove PNG
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-2">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#0B1220]">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
            />
            Publish Live Immediately
          </label>

          <div className="flex items-center gap-2">
            {editingBannerId && (
              <button
                type="button"
                onClick={resetForm}
                className="border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#52606D]"
              >
                Cancel Edit
              </button>
            )}
            <button
              type="submit"
              disabled={saving || !name.trim() || !text.trim()}
              className="bg-[#0B1220] px-4 py-1.5 text-xs font-semibold text-[#67E8F9] hover:bg-[#132238] disabled:opacity-50"
            >
              {saving
                ? 'Saving...'
                : editingBannerId
                  ? 'Update Event Banner'
                  : 'Create Event Banner'}
            </button>
          </div>
        </div>
      </form>

      {/* Saved Event Banners List */}
      <div className="mt-4">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
          Saved Event Banners ({banners.length})
        </p>

        {loading ? (
          <p className="py-4 text-center text-xs text-[#52606D]">Loading event banners...</p>
        ) : banners.length === 0 ? (
          <p className="py-4 text-center text-xs text-[#52606D]">
            No event banners yet. Pick a preset or create one above.
          </p>
        ) : (
          <div className="divide-y divide-[#E2E8F0] border border-[#D8DFE6]">
            {banners.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 bg-white px-3.5 py-2.5 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-block h-3.5 w-8 shrink-0 border border-[#CBD5E1]"
                      style={{ background: buildBannerBackground(b.bgColor) }}
                      title={`BG ${b.bgColor}`}
                    />
                    <span
                      className="inline-block h-3.5 w-3.5 shrink-0 border border-[#CBD5E1]"
                      style={{ backgroundColor: b.textColor }}
                      title={`Text ${b.textColor}`}
                    />
                    {b.iconUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={b.iconUrl} alt="" className="h-4 w-4 object-contain" />
                    )}
                    <span className="font-bold text-[#0B1220]">{b.name}</span>
                    <span
                      className={`border px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                        b.active
                          ? 'border-[#059669]/40 bg-[#ECFDF5] text-[#065F46]'
                          : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#64748B]'
                      }`}
                    >
                      {b.active ? 'Live' : 'Off'}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[11px] text-[#52606D]">{b.text}</p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={busyId === b.id}
                    onClick={() => handleToggleActive(b)}
                    className={`border px-2.5 py-0.5 text-[11px] font-semibold ${
                      b.active
                        ? 'border-[#CBD5E1] bg-white text-[#52606D] hover:border-[#0B1220]'
                        : 'border-[#0B1220] bg-[#0B1220] text-[#67E8F9]'
                    }`}
                  >
                    {b.active ? 'Turn Off' : 'Set Live'}
                  </button>
                  <button
                    type="button"
                    onClick={() => loadForEdit(b)}
                    className="border border-[#CBD5E1] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0B1220] hover:border-[#38BDF8]"
                  >
                    Edit
                  </button>
                  {confirmDeleteId === b.id ? (
                    <>
                      <button
                        type="button"
                        disabled={busyId === b.id}
                        onClick={() => handleDelete(b.id)}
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
                      onClick={() => setConfirmDeleteId(b.id)}
                      className="border border-[#DC2626]/40 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
