# ScrapeMaster Pro 🚀

ScrapeMaster Pro is an enterprise-grade, scalable web scraping platform built with a modern high-performance stack.

## 🏗️ Tech Stack
- **Backend**: FastAPI (Python)
- **Scraping Engine**: Playwright (Async) + Scrapy
- **Task Queue**: Celery + Redis
- **Database**: PostgreSQL
- **Frontend**: React (TypeScript) + Tailwind CSS + Vite
- **Proxy**: Nginx

## 🚀 Getting Started

### Prerequisites
- Docker & Docker Compose installed on your system.

### Installation & Launch

1. **Clone/Navigate** to the project directory:
   ```bash
   cd d:\d\python\webscraper\scrapemaster
   ```

2. **Start the Platform**:
   ```bash
   docker-compose up --build
   ```

3. **Access the Services**:
   - **Frontend Dashboard**: [http://localhost:3000](http://localhost:3000)
   - **API Documentation**: [http://localhost:8000/docs](http://localhost:8000/docs)
   - **Nginx Entry (Reverse Proxy)**: [http://localhost](http://localhost)

## 🛠️ Components
- **API**: Handles user auth, job management, and data retrieval.
- **Worker**: Executes scraping jobs asynchronously using Playwright.
- **DB**: Stores persistent job configurations and extracted data.
- **Redis**: Acts as the message broker for the task queue.
- **Dashboard**: Modern UI for real-time monitoring and job creation.

## 🔒 Security
- JWT-based authentication (Implemented in Backend).
- Role-based access control (Ready for extension).

## 📊 Features
- [x] Multi-step Job Creation Wizard.
- [x] Proxy Rotation support.
- [x] Real-time job status tracking.
- [x] Data Export (CSV/JSON).
- [x] JS-rendered dynamic site support via Playwright.

---
*Built with ❤️ by Antigravity*
