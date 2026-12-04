// Secure localStorage wrapper with versioning, validation, and error handling
// Provides defense against cache poisoning and quota exceeded errors

export interface CacheEnvelope<T> {
  version: number;
  timestamp: number;
  data: T;
  checksum?: string; // Optional integrity check
}
