from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import time

router = APIRouter()

class HashRequest(BaseModel):
    hashes: List[str]

@router.post("/detect")
async def detect_hashes(request: HashRequest):
    # Mock detection logic (Improved Regex logic will be on frontend, this is backend falback/validation)
    results = []
    for h in request.hashes:
        h = h.strip()
        length = len(h)
        detected_type = "Unknown"
        
        if length == 32:
            detected_type = "MD5/NTLM"
        elif length == 40:
            detected_type = "SHA-1"
        elif length == 64:
            detected_type = "SHA-256"
            
        results.append({"hash": h, "type": detected_type})
    return {"results": results}

from services.cracker import local_cracker, external_cracker

@router.post("/crack")
async def crack_hashes(request: HashRequest):
    results = []
    
    for h in request.hashes:
        start_time = time.time()
        plaintext = None
        source = "Not Found"
        
        # 1. Try Local
        plaintext, src = local_cracker.crack(h)
        if plaintext:
            source = src
        else:
            # 2. Try External (only if not found locally)
            # Add small delay to avoid rate limiting loops in this simple version
            plaintext, src = external_cracker.crack(h)
            if plaintext:
                source = src
        
        elapsed = time.time() - start_time
        
        results.append({
            "hash": h,
            "plaintext": plaintext,
            "source": source,
            "time_taken": f"{elapsed:.4f}s"
        })
        
    return {"results": results}
