// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
/**
 * Device identity for single-device account binding.
 *
 * device_uuid is the hard gate the backend compares against the registered
 * device. fingerprint_hash is an advisory-only signal — the server logs it for
 * audit but never blocks on it alone, since browser/OS updates, monitor swaps,
 * and travel-induced timezone changes would otherwise cause false lockouts.
 * Raw fingerprint inputs (user agent, screen size, etc.) are NEVER sent to the
 * server, only the resulting hash.
 */

const DEVICE_UUID_LS_KEY = "device_uuid";
const IDB_DB_NAME = "algoelevate_device";
const IDB_STORE_NAME = "device";
const IDB_KEY = "device_uuid";

let inMemoryFallbackUuid: string | null = null;

function openDeviceDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(IDB_DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(IDB_STORE_NAME)) {
        request.result.createObjectStore(IDB_STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getFromIndexedDB(): Promise<string | null> {
  try {
    const db = await openDeviceDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE_NAME, "readonly");
      const req = tx.objectStore(IDB_STORE_NAME).get(IDB_KEY);
      req.onsuccess = () => resolve((req.result as string | undefined) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function saveToIndexedDB(uuid: string): Promise<void> {
  try {
    const db = await openDeviceDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE_NAME, "readwrite");
      tx.objectStore(IDB_STORE_NAME).put(uuid, IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Best-effort only — localStorage remains the primary store.
  }
}

function getFromLocalStorage(): string | null {
  try {
    return localStorage.getItem(DEVICE_UUID_LS_KEY);
  } catch {
    return null;
  }
}

function saveToLocalStorage(uuid: string): void {
  try {
    localStorage.setItem(DEVICE_UUID_LS_KEY, uuid);
  } catch {
    // Ignore — IndexedDB or the in-memory fallback still covers this session.
  }
}

/**
 * Resolves the device UUID, generating one on first use and persisting it
 * redundantly in localStorage + IndexedDB so a single storage mechanism being
 * cleared doesn't look like a brand new device. Never throws — falls back to
 * an in-memory UUID for the current session if all persistent storage fails.
 */
export async function getOrCreateDeviceUuid(): Promise<string> {
  if (inMemoryFallbackUuid) return inMemoryFallbackUuid;

  const fromLocalStorage = getFromLocalStorage();
  const fromIndexedDb = await getFromIndexedDB();

  const existing = fromLocalStorage ?? fromIndexedDb;
  if (existing) {
    if (!fromLocalStorage) saveToLocalStorage(existing);
    if (!fromIndexedDb) await saveToIndexedDB(existing);
    return existing;
  }

  let uuid: string;
  try {
    uuid = crypto.randomUUID();
  } catch {
    inMemoryFallbackUuid = `ephemeral-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    return inMemoryFallbackUuid;
  }

  saveToLocalStorage(uuid);
  await saveToIndexedDB(uuid);

  if (!getFromLocalStorage() && !(await getFromIndexedDB())) {
    // Both persistent stores are unavailable (e.g. locked-down private mode) —
    // keep this UUID in memory for the rest of the session rather than
    // re-generating a new one on every call.
    inMemoryFallbackUuid = uuid;
  }

  return uuid;
}

/** SHA-256 hash of coarse browser/OS signals. Advisory only — see module docstring. */
export async function computeFingerprintHash(): Promise<string> {
  try {
    const raw = [
      navigator.userAgent,
      navigator.platform,
      `${screen.width}x${screen.height}`,
      navigator.language,
      Intl.DateTimeFormat().resolvedOptions().timeZone,
      String(navigator.hardwareConcurrency ?? ""),
    ].join("|");

    const data = new TextEncoder().encode(raw);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    // Advisory signal only — never block login over a fingerprinting failure.
    return "";
  }
}

export interface DeviceIdentity {
  deviceUuid: string;
  fingerprintHash: string;
}

export async function getDeviceIdentity(): Promise<DeviceIdentity> {
  const [deviceUuid, fingerprintHash] = await Promise.all([
    getOrCreateDeviceUuid(),
    computeFingerprintHash(),
  ]);
  return { deviceUuid, fingerprintHash };
}
