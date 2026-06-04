from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.job import ScrapedData
import json
import csv
from io import StringIO
from fastapi.responses import StreamingResponse

router = APIRouter()

@router.get("/{job_id}", response_model=List[Any])
def get_results(
    *,
    db: Session = Depends(get_db),
    job_id: int,
) -> Any:
    """
    Get results for a specific job.
    """
    results = db.query(ScrapedData).filter(ScrapedData.job_id == job_id).all()
    return [r.content for r in results]

@router.get("/{job_id}/csv")
def get_results_csv(
    *,
    db: Session = Depends(get_db),
    job_id: int,
) -> Any:
    """
    Export results as CSV.
    """
    results = db.query(ScrapedData).filter(ScrapedData.job_id == job_id).all()
    if not results:
        raise HTTPException(status_code=404, detail="No results found")
    
    # Extract keys from the first result
    first_content = results[0].content
    keys = first_content.keys()
    
    output = StringIO()
    writer = csv.DictWriter(output, fieldnames=keys)
    writer.writeheader()
    for r in results:
        writer.writerow(r.content)
    
    output.seek(0)
    return StreamingResponse(
        output,
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=results_{job_id}.csv"}
    )
