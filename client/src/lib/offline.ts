const DB_NAME = 'fittrack-pro'
const DB_VERSION = 1
const STORE_NAME = 'offline-queue'

interface QueueItem {
  id?: number
  timestamp: number
  endpoint: string
  method: string
  data?: Record<string, any>
  status: 'pending' | 'synced' | 'failed'
}

let db: IDBDatabase | null = null

export async function initOfflineDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      db = request.result
      resolve(db)
    }

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true })
        store.createIndex('status', 'status', { unique: false })
        store.createIndex('timestamp', 'timestamp', { unique: false })
      }
    }
  })
}

export async function getDB(): Promise<IDBDatabase> {
  if (!db) {
    db = await initOfflineDB()
  }
  return db
}

export async function queueWorkoutLog(endpoint: string, data: Record<string, any>): Promise<void> {
  const database = await getDB()
  return new Promise((resolve, reject) => {
    const tx = database.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    const item: QueueItem = {
      timestamp: Date.now(),
      endpoint,
      method: 'POST',
      data,
      status: 'pending',
    }

    const request = store.add(item)
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve()
  })
}

export async function getPendingItems(): Promise<QueueItem[]> {
  const database = await getDB()
  return new Promise((resolve, reject) => {
    const tx = database.transaction(STORE_NAME, 'readonly')
    const store = tx.objectStore(STORE_NAME)
    const index = store.index('status')
    const request = index.getAll('pending')

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

export async function markItemSynced(id: number): Promise<void> {
  const database = await getDB()
  return new Promise((resolve, reject) => {
    const tx = database.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    const request = store.get(id)

    request.onsuccess = () => {
      const item = request.result
      if (item) {
        item.status = 'synced'
        const updateRequest = store.put(item)
        updateRequest.onerror = () => reject(updateRequest.error)
        updateRequest.onsuccess = () => resolve()
      } else {
        resolve()
      }
    }

    request.onerror = () => reject(request.error)
  })
}

export async function markItemFailed(id: number): Promise<void> {
  const database = await getDB()
  return new Promise((resolve, reject) => {
    const tx = database.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    const request = store.get(id)

    request.onsuccess = () => {
      const item = request.result
      if (item) {
        item.status = 'failed'
        const updateRequest = store.put(item)
        updateRequest.onerror = () => reject(updateRequest.error)
        updateRequest.onsuccess = () => resolve()
      } else {
        resolve()
      }
    }

    request.onerror = () => reject(request.error)
  })
}

export async function clearSyncedItems(): Promise<void> {
  const database = await getDB()
  return new Promise((resolve, reject) => {
    const tx = database.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    const index = store.index('status')
    const request = index.openCursor('synced')

    request.onerror = () => reject(request.error)

    const deleteRequests: IDBRequest[] = []
    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result
      if (cursor) {
        deleteRequests.push(store.delete(cursor.primaryKey))
        cursor.continue()
      } else {
        Promise.all(deleteRequests).then(() => resolve()).catch(reject)
      }
    }
  })
}
