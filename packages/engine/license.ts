/**
 * Legacy Versa Pro licences are checked offline: a key is `VERSA1.<payload>.<signature>` where the
 * signature (ECDSA P-256 / SHA-256) is made with a private key that only the owner holds.
 * The app embeds just the public key, so it can verify a key but never create one.
 * This is honour-system protection (a determined user can patch a local app); it keeps
 * honest users honest and needs no server, which suits a local-only product.
 */
export interface LicensePayload {
  /** Who the key was issued to (shown back to the user). */
  n: string
  /** Plan. Only `pro` exists today. */
  p: 'pro'
  /** Last valid day, `YYYY-MM-DD` (UTC). Missing = no expiry. */
  e?: string
}
export type LicenseProblem = 'inactive' | 'storage' | 'network' | 'not-configured' | 'format' | 'signature' | 'expired'
export type LicenseCheck = { ok: true; payload: LicensePayload } | { ok: false; problem: LicenseProblem }

/** Public half of the signing key (JWK). Empty until the owner runs `npm run licence -- keygen`. */
export const publicKey: JsonWebKey | undefined = undefined
export const storageKey = 'versa-licence'
const prefix = 'VERSA1'

const decode = (text: string) => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), char => char.charCodeAt(0))

export async function verifyLicense(token: string, key: JsonWebKey | undefined = publicKey, now = new Date()): Promise<LicenseCheck> {
  if (!key) return { ok: false, problem: 'not-configured' }
  const parts = token.trim().split('.')
  if (parts.length !== 3 || parts[0] !== prefix) return { ok: false, problem: 'format' }
  let payload: LicensePayload
  let signature: Uint8Array
  let body: Uint8Array
  try {
    body = decode(parts[1])
    signature = decode(parts[2])
    payload = JSON.parse(new TextDecoder().decode(body))
  } catch { return { ok: false, problem: 'format' } }
  if (!payload || payload.p !== 'pro' || typeof payload.n !== 'string' || (payload.e !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(payload.e))) return { ok: false, problem: 'format' }
  try {
    const verifier = await crypto.subtle.importKey('jwk', key, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
    const valid = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, verifier, signature as BufferSource, new TextEncoder().encode(`${prefix}.${parts[1]}`))
    if (!valid) return { ok: false, problem: 'signature' }
  } catch { return { ok: false, problem: 'signature' } }
  if (payload.e && payload.e < now.toISOString().slice(0, 10)) return { ok: false, problem: 'expired' }
  return { ok: true, payload }
}

let active = false
export const isPro = () => active && Date.now() < validBefore
export const setPro = (value: boolean) => { active = value; validBefore = Infinity }

const read = () => { try { return localStorage.getItem(storageKey) } catch { return null } }

// Admin codes are only checked against DanielPro. No file, filename or contact is sent.
const deviceKey = 'versa-installation-v1'
const endpoint = 'https://danielpro.dev/licence.php'
let validBefore = Infinity
let sequence = 0
function deviceId(create: boolean) {
  try {
    let id = localStorage.getItem(deviceKey)
    if (!id && create) {
      id = crypto.randomUUID()
      localStorage.setItem(deviceKey, id)
    }
    return id
  } catch { return null }
}
async function managed(code: string, action: 'activate' | 'check'): Promise<LicenseCheck> {
  if (!/^[a-f0-9]{20}\.[a-f0-9]{48}$/.test(code)) return {ok:false,problem:'format'}
  const device = deviceId(action === 'activate')
  if (!device) return {ok:false,problem:'storage'}
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 6500)
  try {
    const response = await fetch(endpoint, {
      method:'POST', mode:'cors', credentials:'omit', cache:'no-store', redirect:'error',
      referrerPolicy:'no-referrer', headers:{'Content-Type':'application/json'},
      signal:controller.signal, body:JSON.stringify({action,code,device,app:'versa'})
    })
    if (response.status === 403) return {ok:false,problem:'inactive'}
    if (!response.ok) return {ok:false,problem:'network'}
    const data = await response.json()
    if (data.active !== true || data.app !== 'versa' || typeof data.until !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data.until)) return {ok:false,problem:'inactive'}
    const end = Date.parse(data.until+'T00:00:00+02:00') + 86400000
    if (!Number.isFinite(end) || end <= Date.now()) return {ok:false,problem:'expired'}
    return {ok:true,payload:{p:'pro',n:'Versa Pro',e:data.until}}
  } catch { return {ok:false,problem:'network'} }
  finally { clearTimeout(timer) }
}
async function applyCode(code: string, action: 'activate'|'check', key?: JsonWebKey): Promise<LicenseCheck> {
  const run = ++sequence
  const offline = !!key || code.startsWith(prefix+'.')
  const check = offline ? await verifyLicense(code,key ?? publicKey) : await managed(code,action)
  if (run !== sequence) return {ok:false,problem:'inactive'}
  if (check.ok && action === 'activate') {
    try { localStorage.setItem(storageKey,code) }
    catch { setPro(false); return {ok:false,problem:'storage'} }
  }
  setPro(check.ok)
  if (check.ok && !offline) validBefore = Math.min(Date.now()+900000,Date.parse(check.payload.e+'T00:00:00+02:00')+86400000)
  return check
}
export async function loadLicense(key?: JsonWebKey): Promise<LicenseCheck | undefined> {
  const saved = read()
  if (!saved) { ++sequence; setPro(false); return undefined }
  return applyCode(saved,'check',key)
}
export async function activateLicense(token: string, key?: JsonWebKey): Promise<LicenseCheck> {
  return applyCode(token.trim(),'activate',key)
}
export function removeLicense() {
  ++sequence
  try { localStorage.removeItem(storageKey) } catch { /* Unavailable storage. */ }
  setPro(false)
}
if (typeof window !== 'undefined') {
  window.addEventListener('storage',event => {
    if (event.key === storageKey || event.key === null) void loadLicense()
  })
  window.addEventListener('pageshow',event => { if (event.persisted) void loadLicense() })
  setInterval(() => { if (read() && !document.hidden) void loadLicense() }, 600000)
  document.addEventListener('visibilitychange',() => {
    if (!document.hidden && read() && !isPro()) void loadLicense()
  })
}
