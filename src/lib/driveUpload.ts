const SCOPE = 'https://www.googleapis.com/auth/drive.file'
const FOLDER_NAME = 'PropertyHub'

export const DRIVE_CLIENT_ID: string = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? ''

export function driveUploadReady(): boolean {
  return DRIVE_CLIENT_ID !== ''
}

interface TokenResponse {
  access_token?: string
  error?: string
}

interface GisError {
  type?: string
}

export function requestDriveToken(): Promise<string> {
  return new Promise((resolve, reject) => {
    const oauth2 = (
      window as unknown as {
        google?: {
          accounts?: {
            oauth2?: {
              initTokenClient: (config: unknown) => { requestAccessToken: (opts: unknown) => void }
            }
          }
        }
      }
    ).google?.accounts?.oauth2
    if (!oauth2) {
      reject(new Error('gis-missing'))
      return
    }
    const client = oauth2.initTokenClient({
      client_id: DRIVE_CLIENT_ID,
      scope: SCOPE,
      callback: (resp: TokenResponse) => {
        if (resp.access_token) resolve(resp.access_token)
        else reject(new Error(resp.error ?? 'auth'))
      },
      error_callback: (err: GisError) => reject(new Error(err.type ?? 'popup')),
    })
    client.requestAccessToken({ prompt: '' })
  })
}

export async function ensureDriveFolder(token: string): Promise<string> {
  const query = encodeURIComponent(
    `name = '${FOLDER_NAME}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`,
  )
  const search = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id)&pageSize=1`,
    { headers: { Authorization: `Bearer ${token}` } },
  )
  if (!search.ok) throw new Error('folder-search')
  const found = (await search.json()) as { files?: { id: string }[] }
  if (found.files && found.files.length > 0) return found.files[0].id

  const create = await fetch('https://www.googleapis.com/drive/v3/files?fields=id', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify({
      name: FOLDER_NAME,
      mimeType: 'application/vnd.google-apps.folder',
    }),
  })
  if (!create.ok) throw new Error('folder-create')
  const made = (await create.json()) as { id: string }
  return made.id
}

export async function uploadToDrive(
  token: string,
  folderId: string,
  file: File,
): Promise<string> {
  const mimeType = file.type || 'application/octet-stream'
  const init = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({ name: file.name, parents: [folderId], mimeType }),
    },
  )
  if (!init.ok) throw new Error('upload-init')
  const sessionUrl = init.headers.get('Location') ?? init.headers.get('location')
  if (!sessionUrl) throw new Error('upload-session')

  const put = await fetch(sessionUrl, {
    method: 'PUT',
    headers: { 'Content-Type': mimeType },
    body: file,
  })
  if (!put.ok) throw new Error('upload-put')
  const saved = (await put.json()) as { id: string }
  return saved.id
}

export async function makePublic(token: string, fileId: string): Promise<void> {
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}/permissions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify({ role: 'reader', type: 'anyone' }),
  })
  if (!res.ok) throw new Error('permission')
}
