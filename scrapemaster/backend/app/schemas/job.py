from typing import Optional, List, Dict
from pydantic import BaseModel
from datetime import datetime
from app.models.job import JobStatus

# Shared properties
class JobBase(BaseModel):
    name: Optional[str] = None
    url: Optional[str] = None
    selectors: Optional[Dict[str, str]] = None # {"title": "h1", "price": ".price"}

# Properties to receive via API on creation
class JobCreate(JobBase):
    name: str
    url: str
    selectors: Dict[str, str]

# Properties to receive via API on update
class JobUpdate(JobBase):
    status: Optional[JobStatus] = None

class JobInDBBase(JobBase):
    id: Optional[int] = None
    status: JobStatus
    created_at: datetime
    updated_at: datetime
    result_count: int

    class Config:
        from_attributes = True

# Additional properties to return via API
class Job(JobInDBBase):
    pass
