import sys
import argparse
from scraper.config import URLS
from scraper.fetcher import fetch
from scraper.parser import parse_faculty, parse_generic
from scraper.storage import save_to_csv
from scraper.utils import setup_logger

def run():
    setup_logger()
    parser = argparse.ArgumentParser(description="Web Scraper for IOPB and generic sites.")
    parser.add_argument("--url", type=str, help="URL to scrape generically")
    parser.add_argument("--type", type=str, default="generic", help="Type of page being scraped")
    args = parser.parse_args()

    all_data = []

    if args.url:
        print(f"Scraping generic URL: {args.url}")
        html = fetch(args.url)
        if html:
            all_data.extend(parse_generic(html, args.type))
    else:
        print("Running default IOPB scrape...")
        # Faculty
        html = fetch(URLS["faculty"])
        if html:
            all_data.extend(parse_faculty(html))

        # Research
        html = fetch(URLS["research"])
        if html:
            all_data.extend(parse_generic(html, "research"))

        # Jobs
        html = fetch(URLS["jobs"])
        if html:
            all_data.extend(parse_generic(html, "jobs"))

        # PhD
        html = fetch(URLS["phd"])
        if html:
            all_data.extend(parse_generic(html, "phd"))

    if all_data:
        save_to_csv(all_data)
    else:
        print("No data scraped.")


if __name__ == "__main__":
    run()