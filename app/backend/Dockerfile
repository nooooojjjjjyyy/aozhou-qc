FROM python:3.12-slim

WORKDIR /app

# 使用阿里云镜像源
RUN pip config set global.index-url https://mirrors.aliyun.com/pypi/simple/

COPY pyproject.toml ./
RUN pip install --no-cache-dir     fastapi>=0.115     uvicorn[standard]>=0.30     sqlalchemy[asyncio]>=2.0     aiosqlite>=0.20     alembic>=1.13     pydantic>=2.0     pydantic-settings>=2.0     pyjwt>=2.8     passlib[bcrypt]>=1.7     python-multipart>=0.0.9     aiofiles>=24.0     asyncpg>=0.30     python-dotenv>=1.0     pytest>=9.0     pytest-asyncio>=1.3     httpx>=0.28

COPY . .

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
