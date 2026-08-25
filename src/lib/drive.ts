const DRIVE_FILE_RE = /drive\.google\.com\/file\/d\/([-\w]{10,})/
const DRIVE_ID_PARAM_RE = /[?&]id=([-\w]{10,})/
const DRIVE_LH_RE = /lh3\.googleusercontent\.com\/d\/([-\w]{10,})/
const BARE_ID_RE = /^[-\w]{20,}$/

const DRIVE_IMAGE_PREFIX = 'drive-image:'
const DRIVE_VIDEO_PREFIX = 'drive-video:'

export function extractDriveId(input: string): string | null {
  const raw = input.trim()
  for (const re of [DRIVE_FILE_RE, DRIVE_ID_PARAM_RE, DRIVE_LH_RE]) {
    const match = raw.match(re)
    if (match) return match[1]
  }
  if (BARE_ID_RE.test(raw)) return raw
  return null
}

export function resolveImageSrc(ref: string): string {
  let raw = ref.trim()
  if (raw.toLowerCase().startsWith(DRIVE_IMAGE_PREFIX)) {
    raw = raw.slice(DRIVE_IMAGE_PREFIX.length)
  }
  const id = extractDriveId(raw)
  if (id) return `https://drive.google.com/thumbnail?id=${id}&sz=w1200`
  return raw
}

export function resolveVideo(
  ref: string,
): { kind: 'embed' | 'file'; src: string } {
  let raw = ref.trim()
  if (raw.toLowerCase().startsWith(DRIVE_VIDEO_PREFIX)) {
    raw = raw.slice(DRIVE_VIDEO_PREFIX.length)
  }
  const id = extractDriveId(raw)
  if (id) {
    return { kind: 'embed', src: `https://drive.google.com/file/d/${id}/preview` }
  }
  return { kind: 'file', src: raw }
}

export function driveOpenUrl(ref: string): string | null {
  let raw = ref.trim()
  for (const prefix of [DRIVE_IMAGE_PREFIX, DRIVE_VIDEO_PREFIX]) {
    if (raw.toLowerCase().startsWith(prefix)) raw = raw.slice(prefix.length)
  }
  const id = extractDriveId(raw)
  if (id) return `https://drive.google.com/file/d/${id}/view`
  if (raw.startsWith('http')) return raw
  return null
}
