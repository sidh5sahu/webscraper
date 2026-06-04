import requests
import time
import logging
from scraper.config import HEADERS, DELAY

logger = logging.getLogger(__name__)

def fetch(url):
    try:
        logger.info(f"Fetching URL: {url}")
        response = requests.get(url, headers=HEADERS)
        response.raise_for_status()
        time.sleep(DELAY)
        return response.text
    except Exception as e:
        logger.error(f"Error fetching {url}: {e}")
        print(f"Error fetching {url}: {e}")
        return None