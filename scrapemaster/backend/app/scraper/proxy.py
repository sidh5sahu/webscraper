import random
from typing import Optional

# In a real production app, this would fetch from a database or a provider API
PROXIES = [
    "http://proxy1.example.com:8080",
    "http://proxy2.example.com:8080",
    "http://proxy3.example.com:8080",
]

def get_random_proxy() -> Optional[str]:
    if not PROXIES:
        return None
    return random.choice(PROXIES)
