import hashlib
import requests
import time
from typing import Optional, Tuple

class LocalCracker:
    def __init__(self):
        # Top 100 most common passwords for immediate HITs
        self.common_passwords = [
            "123456", "password", "123456789", "12345", "12345678", "111111", "1234", "1234567", "sunshine", "qwerty",
            "iloveyou", "princess", "admin", "welcome", "123123", "666666", "charlie", "hunter", "google", "cpu",
            "1234567890", "server", "pass", "root", "toor", "changeme", "dragon", "1", "123", "abc",
            "letmein", "matrix", "cyber", "master", "football", "baseball", "monkey", "solo", "starwars"
        ]
        self.rainbow_table = {}
        self._build_table()

    def _build_table(self):
        # Precompute hashes for O(1) lookup
        for pwd in self.common_passwords:
            # MD5
            self.rainbow_table[hashlib.md5(pwd.encode()).hexdigest()] = (pwd, "MD5")
            # SHA1
            self.rainbow_table[hashlib.sha1(pwd.encode()).hexdigest()] = (pwd, "SHA-1")
            # SHA256
            self.rainbow_table[hashlib.sha256(pwd.encode()).hexdigest()] = (pwd, "SHA-256")

    def crack(self, hash_str: str) -> Tuple[Optional[str], Optional[str]]:
        """Returns (plaintext, type) if found, else (None, None)"""
        hash_str = hash_str.lower().strip()
        if hash_str in self.rainbow_table:
            return self.rainbow_table[hash_str][0], "Local Dictionary"
        return None, None

class ExternalCracker:
    def crack(self, hash_str: str) -> Tuple[Optional[str], Optional[str]]:
        """Tries to crack using free APIs"""
        # Example using a free public API (hash.fyi or similar)
        # Note: Availability of free APIs varies. Using a simple GET structure common to many.
        try:
            # hash.fyi is a clean, free API for simple lookups
            response = requests.get(f"https://hash.fyi/api/{hash_str}", timeout=2)
            if response.status_code == 200:
                data = response.json()
                if data and "content" in data and data["content"]:
                     return data["content"], "External API (hash.fyi)"
        except Exception:
            pass # Fail silently on API errors
            
        return None, None

# Singleton instances
local_cracker = LocalCracker()
external_cracker = ExternalCracker()
