# IOPB Web Scraper

Scrapes:
- Faculty
- Research
- Jobs
- PhD info

## Run locally
pip install -r requirements.txt
python main.py

## Run with Docker
docker build -t iopb-scraper .
docker run iopb-scraper