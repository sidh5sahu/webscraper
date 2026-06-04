from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api.api_v1.endpoints import deps
from app.core.db import get_db
from app.models.job import ScrapeJob
from app.schemas.job import Job, JobCreate, JobUpdate

router = APIRouter()

@router.get("/", response_model=List[Job])
def read_jobs(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    # current_user = Depends(deps.get_current_user)  # Add auth later for simplicity in testing
) -> Any:
    """
    Retrieve jobs.
    """
    jobs = db.query(ScrapeJob).offset(skip).limit(limit).all()
    return jobs

@router.post("/", response_model=Job)
def create_job(
    *,
    db: Session = Depends(get_db),
    job_in: JobCreate,
) -> Any:
    """
    Create new job.
    """
    job = ScrapeJob(
        name=job_in.name,
        url=job_in.url,
        selectors=job_in.selectors
    )
    db.add(job)
    db.commit()
    db.refresh(job)
    return job

@router.get("/{id}", response_model=Job)
def read_job(
    *,
    db: Session = Depends(get_db),
    id: int,
) -> Any:
    """
    Get job by ID.
    """
    job = db.query(ScrapeJob).filter(ScrapeJob.id == id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

from app.worker.tasks import run_scrape_job

@router.post("/{id}/run", response_model=Job)
def trigger_job(
    *,
    db: Session = Depends(get_db),
    id: int,
) -> Any:
    """
    Trigger a scraping job.
    """
    job = db.query(ScrapeJob).filter(ScrapeJob.id == id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    job.status = JobStatus.PENDING
    db.commit()
    
    # Trigger Celery task
    run_scrape_job.delay(job.id)
    
    return job
