import asyncio
from typing import Dict, Any, List
from playwright.async_api import async_playwright
import logging

logger = logging.getLogger(__name__)

async def scrape_dynamic(url: str, selectors: Dict[str, str]) -> List[Dict[str, Any]]:
    results = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        )
        page = await context.new_page()
        
        try:
            logger.info(f"Navigating to {url}")
            await page.goto(url, wait_until="networkidle", timeout=60000)
            
            extracted_data = {}
            for field, selector in selectors.items():
                element = await page.query_selector(selector)
                if element:
                    extracted_data[field] = await element.inner_text()
                else:
                    extracted_data[field] = None
            
            if extracted_data:
                results.append(extracted_data)
                
        except Exception as e:
            logger.error(f"Error scraping {url}: {e}")
        finally:
            await browser.close()
            
    return results
