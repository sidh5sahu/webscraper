import asyncio
from typing import Dict, Any
from app.worker.celery_app import celery_app
from app.core.db import SessionLocal
from app.models.job import ScrapeJob, ScrapedData, JobStatus
from app.scraper.engine import scrape_dynamic
import logging

logger = logging.getLogger(__name__)

@celery_app.task(name="app.worker.tasks.run_scrape_job")
def run_scrape_job(job_id: int):
    db = SessionLocal()
    job = db.query(ScrapeJob).filter(ScrapeJob.id == job_id).first()
    if not job:
        logger.error(f"Job {job_id} not found")
        return

    job.status = JobStatus.RUNNING
    db.commit()

    try:
        # Run the async scraper in the synchronous Celery worker
        loop = asyncio.get_event_loop()
        results = loop.run_until_complete(scrape_dynamic(job.url, job.selectors))

        for item in results:
            scraped_item = ScrapedData(job_id=job.id, content=item)
            db.add(scraped_item)
        
        job.status = JobStatus.COMPLETED
        job.result_count = len(results)
        
    except Exception as e:
        logger.error(f"Job {job_id} failed: {e}")
        job.status = JobStatus.FAILED
    finally:
        db.commit()
        db.close()
