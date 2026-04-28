.PHONY: dev frontend backend install clean migrate makemigration

# Install all dependencies
install:
	cd frontend && npm install
	cd backend && uv sync

# Start both frontend and backend
dev:
	@echo "🚀 Starting development environment..."
	@make backend &
	@make frontend

# Start frontend only
frontend:
	cd frontend && npm run dev

# Start backend only
backend:
	cd backend && uv run uvicorn app.main:app --reload --port 8000

# Build frontend for production
build:
	cd frontend && npm run build

# Clean build artifacts
clean:
	rm -rf frontend/dist
	rm -rf backend/__pycache__
	rm -rf backend/**/__pycache__
	rm -rf backend/uploads/
	find . -name "*.pyc" -delete
	find . -name "*.db" -not -path "*/node_modules/*" -delete

# Run database migrations
migrate:
	cd backend && PYTHONPATH=. uv run alembic upgrade head

# Create a new migration
makemigration:
	cd backend && PYTHONPATH=. uv run alembic revision --autogenerate -m "$(msg)"
