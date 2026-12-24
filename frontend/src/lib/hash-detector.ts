export interface HashInfo {
  type: string;
  description: string;
}

export function detectHashType(hash: string): HashInfo {
  hash = hash.trim().toLowerCase();
  const len = hash.length;

  // Regex patterns
  const md5Regex = /^[a-f0-9]{32}$/;
  const sha1Regex = /^[a-f0-9]{40}$/;
  const sha256Regex = /^[a-f0-9]{64}$/;
  const bcryptRegex = /^\$2[ayb]\$.{56}$/;
  const ntlmRegex = /^[a-f0-9]{32}$/; // Same length as MD5, context usually helps, but for raw strings we guess

  if (bcryptRegex.test(hash)) return { type: 'Bcrypt', description: 'Blowfish-based hashing' };
  if (sha256Regex.test(hash)) return { type: 'SHA-256', description: 'Secure Hash Algorithm 256' };
  if (sha1Regex.test(hash)) return { type: 'SHA-1', description: 'Secure Hash Algorithm 1' };
  if (md5Regex.test(hash)) return { type: 'MD5/NTLM', description: 'Message Digest 5 or NTLM' };
  
  // Fallbacks by length
  if (len === 32) return { type: 'MD5/NTLM (Weak)', description: 'Likely MD5 or NTLM' };
  if (len === 40) return { type: 'SHA-1 (Weak)', description: 'Likely SHA-1' };
  if (len === 64) return { type: 'SHA-256', description: 'Likely SHA-256' };

  return { type: 'Unknown', description: 'Could not identify hash type' };
}
