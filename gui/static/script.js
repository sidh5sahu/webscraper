document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('url-input');
    const typeSelect = document.getElementById('type-select');
    const scrapeBtn = document.getElementById('scrape-btn');
    const downloadBtn = document.getElementById('download-btn');
    const resultsContainer = document.getElementById('results-container');
    const statusMessage = document.getElementById('status-message');
    const tableHead = document.getElementById('table-head');
    const tableBody = document.getElementById('table-body');

    let currentResults = [];

    scrapeBtn.addEventListener('click', async () => {
        const url = urlInput.value.trim();
        const type = typeSelect.value;

        if (!url) {
            showStatus('Please enter a URL', 'error');
            return;
        }

        showStatus('Fetching data...', 'loading');
        scrapeBtn.disabled = true;
        resultsContainer.style.display = 'none';

        try {
            const response = await fetch('/scrape', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url, type })
            });

            const data = await response.json();

            if (response.ok) {
                currentResults = data.results;
                if (currentResults.length > 0) {
                    renderTable(currentResults);
                    resultsContainer.style.display = 'block';
                    showStatus(`${currentResults.length} records extracted successfully`, '');
                } else {
                    showStatus('No data found on this page', 'error');
                }
            } else {
                showStatus(data.error || 'Failed to scrape', 'error');
            }
        } catch (err) {
            showStatus('Connection error', 'error');
        } finally {
            scrapeBtn.disabled = false;
        }
    });

    function renderTable(results) {
        // Clear table
        tableHead.innerHTML = '';
        tableBody.innerHTML = '';

        if (results.length === 0) return;

        // Get all unique keys for headers
        const keys = Array.from(new Set(results.flatMap(obj => Object.keys(obj))));
        
        // Render headers
        keys.forEach(key => {
            const th = document.createElement('th');
            th.textContent = key.charAt(0).toUpperCase() + key.slice(1);
            tableHead.appendChild(th);
        });

        // Render rows
        results.forEach(row => {
            const tr = document.createElement('tr');
            keys.forEach(key => {
                const td = document.createElement('td');
                td.textContent = row[key] || '';
                tr.appendChild(td);
            });
            tableBody.appendChild(tr);
        });
    }

    function showStatus(msg, className) {
        statusMessage.textContent = msg;
        statusMessage.className = 'status ' + className;
    }

    downloadBtn.addEventListener('click', () => {
        if (currentResults.length === 0) return;

        const keys = Array.from(new Set(currentResults.flatMap(obj => Object.keys(obj))));
        const csvContent = [
            keys.join(','),
            ...currentResults.map(row => 
                keys.map(key => {
                    let cell = row[key] ? String(row[key]) : '';
                    cell = cell.replace(/"/g, '""');
                    return `"${cell}"`;
                }).join(',')
            )
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "scraped_data.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
});
