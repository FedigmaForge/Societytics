// DEMO ONLY: accounts are kept in this browser's localStorage, not on a server.
// This is not real security. Before going live, replace the body of each
// exported function with a call to your backend; the screens can stay the same.

const USERS_KEY = 'society.users'
const GUARDS_KEY = 'society.guards'
const SESSION_KEY = 'society.session'

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

const cleanEmail = (email) => email.trim().toLowerCase()
const cleanGuardId = (guardId) => guardId.trim().toUpperCase()

const toHex = (bytes) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')

// Passwords and PINs are stored as salted hashes, never as plain text.
async function hashSecret(secret, salt) {
  if (!crypto.subtle) {
    throw new Error('Please open the app on localhost or over HTTPS.')
  }
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(secret), 'PBKDF2', false, ['deriveBits'],
  )
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 100000 },
    key,
    256,
  )
  return toHex(new Uint8Array(bits))
}

async function protect(secret) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  return { salt, hash: await hashSecret(secret, salt) }
}

const matches = async (secret, account) =>
  (await hashSecret(secret, account.salt)) === account.hash

// SESSION

export const getSession = () => read(SESSION_KEY, null)
export const signOut = () => localStorage.removeItem(SESSION_KEY)

// Details of the signed-in person, without their password or PIN
export function getProfile() {
  const session = getSession() ?? {}
  if (session.role === 'guard') {
    const guard = read(GUARDS_KEY, []).find((g) => g.guardId === session.guardId)
    return { name: guard?.fullName || session.guardId, role: 'Security guard', mobile: guard?.mobile, guardId: session.guardId }
  }
  if (session.role === 'user') {
    const user = read(USERS_KEY, []).find((u) => u.email === session.email)
    return { name: user?.fullName || session.email, role: 'Society admin', mobile: user?.mobile, email: session.email }
  }
  return { name: 'Resident', role: 'Resident', mobile: session.mobile }
}

// OTP codes are not checked yet: that needs an SMS service.
export const signInWithMobile = (mobile) =>
  write(SESSION_KEY, { role: 'resident', mobile })

// EMAIL ACCOUNTS

export async function registerUser({ fullName, mobile, email, password }) {
  const secret = await protect(password)
  const users = read(USERS_KEY, [])
  const id = cleanEmail(email)
  if (users.some((u) => u.email === id)) {
    throw new Error('An account with this email already exists.')
  }
  write(USERS_KEY, [...users, { fullName: fullName.trim(), mobile, email: id, ...secret }])
}

export async function signInWithEmail(email, password) {
  const user = read(USERS_KEY, []).find((u) => u.email === cleanEmail(email))
  if (!user || !(await matches(password, user))) {
    throw new Error('Incorrect email or password. If you are new here, please sign up first.')
  }
  write(SESSION_KEY, { role: 'user', email: user.email })
}

export async function resetPassword(email, password) {
  const secret = await protect(password)
  const users = read(USERS_KEY, [])
  const id = cleanEmail(email)
  if (!users.some((u) => u.email === id)) {
    throw new Error('No account was found for this email.')
  }
  write(USERS_KEY, users.map((u) => (u.email === id ? { ...u, ...secret } : u)))
}

// GUARD ACCOUNTS

export async function registerGuard({ fullName, guardId, mobile, pin }) {
  const secret = await protect(pin)
  const guards = read(GUARDS_KEY, [])
  const id = cleanGuardId(guardId)
  if (guards.some((g) => g.guardId === id)) {
    throw new Error('This Guard ID is already registered.')
  }
  write(GUARDS_KEY, [...guards, { fullName: fullName.trim(), guardId: id, mobile, ...secret }])
}

export async function signInGuard({ guardId, mobile, pin }) {
  const guard = read(GUARDS_KEY, []).find((g) => g.guardId === cleanGuardId(guardId))
  if (!guard || guard.mobile !== mobile || !(await matches(pin, guard))) {
    throw new Error('Incorrect Guard ID, mobile number or PIN.')
  }
  write(SESSION_KEY, { role: 'guard', guardId: guard.guardId })
}
