from bs4 import BeautifulSoup

def parse_faculty(html):
    soup = BeautifulSoup(html, "lxml")
    data = []

    # Look for the members table
    table = soup.find("table")
    if not table:
        # Fallback to rows if no table found
        rows = soup.find_all("tr")
    else:
        rows = table.find_all("tr")

    for row in rows:
        cols = row.find_all("td")
        if len(cols) >= 2:
            name_tag = cols[0].find("a")
            if name_tag:
                name = name_tag.get_text(strip=True)
                link = name_tag.get("href")
                designation = cols[1].get_text(strip=True)
                data.append({
                    "type": "faculty",
                    "name": name,
                    "designation": designation,
                    "profile_link": link
                })
        else:
            text = row.get_text(strip=True)
            if text:
                data.append({"type": "faculty", "content": text})

    return data


def parse_generic(html, page_type="generic"):
    soup = BeautifulSoup(html, "lxml")
    
    # Try to find the main content
    # Remove script and style elements
    for script in soup(["script", "style"]):
        script.extract()

    data = []
    
    # Extract titles
    for h in soup.find_all(["h1", "h2", "h3"]):
        text = h.get_text(strip=True)
        if text:
            data.append({"type": page_type, "category": "heading", "content": text})

    # Extract paragraphs
    for p in soup.find_all("p"):
        text = p.get_text(strip=True)
        if text:
            data.append({"type": page_type, "category": "paragraph", "content": text})

    return data