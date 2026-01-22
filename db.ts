
import { HistoryRecord, UniversityAnalysis, SynapticConnection } from "./types";

const DB_NAME = "Edraak_Universal_Archive";
const STORE_NAME = "manifestos";
const DB_VERSION = 1;

// --- Low-Level IndexedDB Wrapper ---

const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("timestamp", "timestamp", { unique: false });
        store.createIndex("coreNucleus", "coreNucleus", { unique: false }); // Indexing by content core
      }
    };

    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };

    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
};

export const saveRecord = async (text: string, analysis: UniversityAnalysis, embedding?: number[]): Promise<HistoryRecord> => {
  const db = await openDB();
  const transaction = db.transaction(STORE_NAME, "readwrite");
  const store = transaction.objectStore(STORE_NAME);

  const record: HistoryRecord = {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    inputText: text,
    coreNucleus: analysis.executiveSummary.coreNucleus,
    analysis: analysis,
    embedding: embedding // Storing the semantic vector
  };

  return new Promise((resolve, reject) => {
    const request = store.add(record);
    request.onsuccess = () => resolve(record);
    request.onerror = () => reject(request.error);
  });
};

export const getAllRecords = async (): Promise<HistoryRecord[]> => {
  const db = await openDB();
  const transaction = db.transaction(STORE_NAME, "readonly");
  const store = transaction.objectStore(STORE_NAME);
  const index = store.index("timestamp");

  return new Promise((resolve, reject) => {
    // Get all records sorted by timestamp (newest first requires manual reversal usually, 
    // but we can just use 'prev' cursor direction or reverse in JS)
    const request = index.getAll();
    request.onsuccess = () => {
      const results = request.result as HistoryRecord[];
      resolve(results.reverse()); // Newest first
    };
    request.onerror = () => reject(request.error);
  });
};

export const deleteRecord = async (id: string): Promise<void> => {
  const db = await openDB();
  const transaction = db.transaction(STORE_NAME, "readwrite");
  const store = transaction.objectStore(STORE_NAME);

  return new Promise((resolve, reject) => {
    const request = store.delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const clearDatabase = async (): Promise<void> => {
  const db = await openDB();
  const transaction = db.transaction(STORE_NAME, "readwrite");
  const store = transaction.objectStore(STORE_NAME);
  
  return new Promise((resolve, reject) => {
     const request = store.clear();
     request.onsuccess = () => resolve();
     request.onerror = () => reject(request.error);
  });
}

// ==========================================
// 🧠 VECTOR SEARCH ENGINE (Client-Side)
// ==========================================

// Calculate Cosine Similarity between two vectors
const cosineSimilarity = (vecA: number[], vecB: number[]): number => {
    const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
    const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
    const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
    if (magnitudeA === 0 || magnitudeB === 0) return 0;
    return dotProduct / (magnitudeA * magnitudeB);
};

export const findRelatedMemories = async (currentEmbedding: number[], threshold = 0.7, limit = 5): Promise<SynapticConnection[]> => {
    const records = await getAllRecords();
    const connections: SynapticConnection[] = [];

    // Brute-force scan (Acceptable for client-side DB < 1000 items)
    // For larger DBs, we would need an HNSW index, but that's overkill for Phase 1.
    for (const record of records) {
        if (!record.embedding) continue; // Skip records without vectors

        const similarity = cosineSimilarity(currentEmbedding, record.embedding);
        
        if (similarity >= threshold) {
            connections.push({
                recordId: record.id,
                nucleus: record.coreNucleus,
                similarity: similarity,
                timestamp: record.timestamp
            });
        }
    }

    // Sort by similarity descending and slice
    return connections.sort((a, b) => b.similarity - a.similarity).slice(0, limit);
};
