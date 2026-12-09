'use client'

/**
 * Real PDF encryption/decryption in the browser using qpdf 12.2.0 compiled to WebAssembly
 * (npm: @neslinesli93/qpdf-wasm). The files are served as static assets from
 * /public/vendor/qpdf-12.2.0 and loaded only when someone protects or unlocks a PDF,
 * so they never touch the page bundle. To update: copy dist/qpdf.js, dist/qpdf.wasm and
 * LICENSE from node_modules/@neslinesli93/qpdf-wasm into a new versioned folder.
 */

const BASE = '/vendor/qpdf-12.2.0'

interface QpdfInstance {
  callMain: (args: string[]) => number
  FS: { writeFile: (p: string, d: Uint8Array) => void; readFile: (p: string) => Uint8Array; unlink: (p: string) => void }
}
type QpdfFactory = (opts: Record<string, unknown>) => Promise<QpdfInstance>

export class WrongPasswordError extends Error {}
export class NotEncryptedError extends Error {}
export class AlreadyEncryptedError extends Error {}

let factoryPromise: Promise<QpdfFactory> | null = null

function loadFactory(): Promise<QpdfFactory> {
  if (factoryPromise) return factoryPromise
  factoryPromise = new Promise<QpdfFactory>((resolve, reject) => {
    const w = window as unknown as { Module?: QpdfFactory }
    if (typeof w.Module === 'function') return resolve(w.Module)
    const s = document.createElement('script')
    s.src = `${BASE}/qpdf.js`
    s.async = true
    s.onload = () => (typeof w.Module === 'function' ? resolve(w.Module) : reject(new Error('qpdf failed to initialise')))
    s.onerror = () => reject(new Error('Could not load the PDF engine. Check your connection and try again.'))
    document.head.appendChild(s)
  }).catch((e) => {
    factoryPromise = null
    throw e
  })
  return factoryPromise
}

/** Start downloading qpdf early (e.g. when a PDF is picked) so the button responds instantly. */
export function preloadQpdf() {
  loadFactory().catch(() => {})
  compiledWasm().catch(() => {})
}

let wasmModulePromise: Promise<WebAssembly.Module> | null = null
function compiledWasm(): Promise<WebAssembly.Module> {
  if (!wasmModulePromise) {
    wasmModulePromise = fetch(`${BASE}/qpdf.wasm`)
      .then((r) => {
        if (!r.ok) throw new Error('Could not load the PDF engine. Check your connection and try again.')
        return r.arrayBuffer()
      })
      .then((b) => WebAssembly.compile(b))
      .catch((e) => {
        wasmModulePromise = null
        throw e
      })
  }
  return wasmModulePromise
}

/** Runs one qpdf command on a fresh instance (qpdf's main() isn't re-entrant). */
async function run(args: (inPath: string, outPath: string) => string[], input: Uint8Array) {
  const [factory, wasm] = await Promise.all([loadFactory(), compiledWasm()])
  const log: string[] = []
  const qpdf = await factory({
    locateFile: (p: string) => `${BASE}/${p}`,
    // reuse the compiled module: only instantiation happens per run
    instantiateWasm: (imports: WebAssembly.Imports, done: (i: WebAssembly.Instance, m: WebAssembly.Module) => void) => {
      WebAssembly.instantiate(wasm, imports).then((inst) => done(inst, wasm))
      return {}
    },
    noInitialRun: true,
    print: (t: string) => log.push(t),
    printErr: (t: string) => log.push(t),
  })
  const inPath = '/in.pdf'
  const outPath = '/out.pdf'
  qpdf.FS.writeFile(inPath, input)
  let code: number
  try {
    code = qpdf.callMain(args(inPath, outPath))
  } catch (e) {
    // emscripten throws ExitStatus when main() calls exit()
    const status = (e as { status?: number })?.status
    if (typeof status !== 'number') throw e
    code = status
  }
  let output: Uint8Array | null = null
  try {
    output = qpdf.FS.readFile(outPath)
  } catch {
    output = null
  }
  return { code, output, log: log.join('\n') }
}

/**
 * True if the PDF is encrypted. Every encrypted PDF names an /Encrypt dictionary in its
 * trailer (or xref stream dictionary), which is never compressed, so a byte scan is reliable.
 * (qpdf's --requires-password / --is-encrypted can't be used: in this wasm build they exit
 * with code 2 for encrypted files, the same code as "not encrypted".)
 */
function isEncrypted(input: Uint8Array): boolean {
  const text = new TextDecoder('latin1').decode(input)
  return /\/Encrypt\s*\d+\s+\d+\s+R/.test(text) || /\/Encrypt\s*<</.test(text)
}

const ok = (r: { code: number; output: Uint8Array | null }) => (r.code === 0 || r.code === 3) && !!r.output && r.output.length > 0

function randomPassword() {
  const bytes = new Uint8Array(24)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Encrypt with AES-256. Opening the file requires `userPassword`. A random owner password
 * is generated so permissions can't be changed without it.
 */
export async function protectPdf(input: Uint8Array, userPassword: string): Promise<Uint8Array> {
  let source = input
  if (isEncrypted(input)) {
    // Files with only permission restrictions open without a password: strip that first.
    const plain = await run((i, o) => ['--decrypt', i, o], input)
    if (!ok(plain)) throw new AlreadyEncryptedError('This PDF already has a password. Unlock it first, then protect it again.')
    source = plain.output!
  }
  const r = await run(
    (i, o) => ['--encrypt', `--user-password=${userPassword}`, `--owner-password=${randomPassword()}`, '--bits=256', '--', i, o],
    source
  )
  // qpdf exit codes: 0 = success, 3 = success with warnings
  if (!ok(r) || !isEncrypted(r.output!)) throw new Error('Could not encrypt this PDF. The file may be damaged.')
  return r.output!
}

/** Remove encryption. Needs the password unless the file opens without one. */
export async function unlockPdf(input: Uint8Array, password: string): Promise<Uint8Array> {
  if (!isEncrypted(input)) throw new NotEncryptedError('This PDF is not password-protected, so there is nothing to unlock.')
  let r = await run((i, o) => [`--password=${password}`, '--decrypt', i, o], input)
  // Permission-only PDFs open with an empty password
  if (!ok(r)) r = await run((i, o) => ['--decrypt', i, o], input)
  if (!ok(r) || isEncrypted(r.output!)) throw new WrongPasswordError('That password is not correct for this PDF.')
  return r.output!
}
