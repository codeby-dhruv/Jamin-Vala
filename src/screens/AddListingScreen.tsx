import { useRef, useState } from 'react'
import type { MediaItem, Property } from '../types'
import { useApp } from '../lib/store'
import { TopBar } from '../components/TopBar'
import {
  driveUploadReady,
  ensureDriveFolder,
  makePublic,
  requestDriveToken,
  uploadToDrive,
} from '../lib/driveUpload'

interface PendingFile {
  id: string
  file: File
  kind: 'image' | 'video'
  status: 'pending' | 'uploading' | 'done' | 'error'
}

let fileCounter = 0

export function AddListingScreen() {
  const { addListing, navigate, source, showToast, t } = useApp()
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [phone, setPhone] = useState('')
  const [files, setFiles] = useState<PendingFile[]>([])
  const [manualPhotos, setManualPhotos] = useState('')
  const [manualVideos, setManualVideos] = useState('')
  const [errors, setErrors] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [uploadedCount, setUploadedCount] = useState(0)
  const photoInput = useRef<HTMLInputElement>(null)
  const videoInput = useRef<HTMLInputElement>(null)

  const patchFile = (id: string, patch: Partial<PendingFile>) =>
    setFiles((current) => current.map((f) => (f.id === id ? { ...f, ...patch } : f)))

  const onPick = (kind: 'image' | 'video') => (event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(event.target.files ?? [])
    if (picked.length === 0) return
    setFiles((current) => [
      ...current,
      ...picked.map((file) => ({
        id: `f${++fileCounter}`,
        file,
        kind,
        status: 'pending' as const,
      })),
    ])
    event.target.value = ''
  }

  const removeFile = (id: string) =>
    setFiles((current) => current.filter((f) => f.id !== id))

  const uploadMedia = async (): Promise<MediaItem[]> => {
    if (driveUploadReady()) {
      if (files.length === 0) return []
      const token = await requestDriveToken()
      const folderId = await ensureDriveFolder(token)
      const media: MediaItem[] = []
      let done = 0
      for (const item of files) {
        patchFile(item.id, { status: 'uploading' })
        const fileId = await uploadToDrive(token, folderId, item.file)
        await makePublic(token, fileId)
        patchFile(item.id, { status: 'done' })
        media.push({ kind: item.kind, ref: `drive-${item.kind}:${fileId}` })
        done += 1
        setUploadedCount(done)
      }
      return media
    }
    const media: MediaItem[] = []
    for (const line of manualPhotos.split('\n')) {
      const ref = line.trim()
      if (ref) media.push({ kind: 'image', ref })
    }
    for (const line of manualVideos.split('\n')) {
      const ref = line.trim()
      if (ref) media.push({ kind: 'video', ref })
    }
    return media
  }

  const submit = async () => {
    const problems: string[] = []
    if (title.trim().length < 5) problems.push(t('f_title'))
    if (!price || Number(price) <= 0) problems.push(t('f_price'))
    if (!driveUploadReady() && manualPhotos.trim() === '' && manualVideos.trim() === '' && files.length === 0)
      problems.push(t('f_photos'))
    if (problems.length > 0) {
      setErrors(problems)
      return
    }
    setErrors([])
    setSubmitting(true)
    setUploadedCount(0)

    try {
      const media = await uploadMedia()
      const property: Omit<Property, 'id'> = {
        title: title.trim(),
        description: description.trim(),
        price: Number(price),
        currency: 'USD',
        listingType: 'sale',
        propertyType: 'house',
        bedrooms: 0,
        bathrooms: 0,
        areaSqft: 0,
        address: '',
        city: '',
        media,
        amenities: [],
        featured: false,
        status: 'available',
        agent: { name: 'Dealer', phone: phone.trim() },
        createdAt: Date.now(),
      }
      const created = await addListing(property)
      setSubmitting(false)
      setTitle('')
      setPrice('')
      setDescription('')
      setPhone('')
      setFiles([])
      setManualPhotos('')
      setManualVideos('')
      navigate({ name: 'detail', id: created.id })
    } catch (error) {
      setSubmitting(false)
      const message = error instanceof Error ? error.message : ''
      showToast(message.includes('auth') || message.includes('popup') ? t('auth_error') : t('upload_error'))
      setFiles((current) =>
        current.map((f) => (f.status === 'uploading' ? { ...f, status: 'pending' } : f)),
      )
    }
  }

  const totalToUpload = files.length

  return (
    <div className="screen-inner">
      <TopBar title={t('post_listing')} />

      <div className="form-card">
        {driveUploadReady() ? (
          <div className="notice notice-ok">{t('drive_ready_note')}</div>
        ) : (
          <div className="notice">{t('drive_manual_note')}</div>
        )}

        {errors.length > 0 && (
          <div className="error-box" role="alert">
            <ul>
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="filter-group">
          <label className="filter-label" htmlFor="a-title">
            {t('f_title')}
          </label>
          <input
            id="a-title"
            className="input"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={80}
          />
        </div>

        <div className="filter-group">
          <label className="filter-label" htmlFor="a-price">
            {t('f_price')}
          </label>
          <input
            id="a-price"
            className="input"
            inputMode="numeric"
            placeholder="250000"
            value={price}
            onChange={(event) => setPrice(event.target.value.replace(/[^\d]/g, ''))}
          />
        </div>

        <div className="filter-group">
          <label className="filter-label" htmlFor="a-desc">
            {t('f_desc')}
          </label>
          <textarea
            id="a-desc"
            className="input textarea"
            rows={4}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        {driveUploadReady() ? (
          <>
            <div className="filter-group">
              <label className="filter-label">{t('f_media_photos')}</label>
              <input
                ref={photoInput}
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={onPick('image')}
              />
              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={() => photoInput.current?.click()}
              >
                {t('f_photos_btn')}
              </button>
            </div>

            <div className="filter-group">
              <label className="filter-label">{t('f_media_videos')}</label>
              <input
                ref={videoInput}
                type="file"
                accept="video/*"
                multiple
                hidden
                onChange={onPick('video')}
              />
              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={() => videoInput.current?.click()}
              >
                {t('f_videos_btn')}
              </button>
            </div>

            {files.length > 0 && (
              <div className="upload-list">
                {files.map((item) => (
                  <div className="upload-row" key={item.id}>
                    <span className={`upload-dot ${item.status}`} />
                    <span className="upload-name">
                      {item.kind === 'image' ? '🖼' : '🎬'} {item.file.name}
                    </span>
                    <span className="upload-status">
                      {item.status === 'uploading'
                        ? t('uploading_drive')
                        : item.status === 'done'
                          ? '✓'
                          : ''}
                    </span>
                    {item.status !== 'uploading' && (
                      <button
                        type="button"
                        className="upload-remove"
                        aria-label="Remove"
                        onClick={() => removeFile(item.id)}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="filter-group">
              <label className="filter-label" htmlFor="a-photos">
                {t('f_media_photos')}
              </label>
              <textarea
                id="a-photos"
                className="input textarea mono"
                rows={3}
                placeholder={'https://drive.google.com/file/d/FILE_ID/view\nFILE_ID'}
                value={manualPhotos}
                onChange={(event) => setManualPhotos(event.target.value)}
              />
            </div>
            <div className="filter-group">
              <label className="filter-label" htmlFor="a-videos">
                {t('f_media_videos')}
              </label>
              <textarea
                id="a-videos"
                className="input textarea mono"
                rows={2}
                placeholder="https://drive.google.com/file/d/VIDEO_ID/view"
                value={manualVideos}
                onChange={(event) => setManualVideos(event.target.value)}
              />
            </div>
          </>
        )}

        <div className="filter-group">
          <label className="filter-label" htmlFor="a-phone">
            {t('f_phone_optional')}
          </label>
          <input
            id="a-phone"
            className="input"
            inputMode="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </div>

        {submitting && driveUploadReady() && totalToUpload > 0 && (
          <p className="upload-progress">
            {t('uploading_drive')} · {uploadedCount}/{totalToUpload}
          </p>
        )}

        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={submitting}
          onClick={() => void submit()}
        >
          {submitting ? t('publishing') : t('publish')}
        </button>
        <p className="field-hint field-hint-center">
          {source === 'firestore' ? t('saves_firestore') : t('saves_local')}
        </p>
      </div>
    </div>
  )
}
