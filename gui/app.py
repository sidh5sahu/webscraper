import sys
import os
from flask import Flask, render_template, request, jsonify

# Add parent directory to sys.path to import scraper package
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from scraper.fetcher import fetch
from scraper.parser import parse_faculty, parse_generic

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/scrape', methods=['POST'])
def scrape():
    data = request.json
    url = data.get('url')
    scrape_type = data.get('type', 'generic')
    
    if not url:
        return jsonify({"error": "URL is required"}), 400
        
    html = fetch(url)
    if not html:
        return jsonify({"error": "Failed to fetch URL"}), 500
        
    if scrape_type == 'faculty':
        results = parse_faculty(html)
    else:
        results = parse_generic(html, scrape_type)
        
    return jsonify({"results": results})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
