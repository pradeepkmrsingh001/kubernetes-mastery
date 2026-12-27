import psycopg

from app import config


# Create a PostgreSQL database connection
# using the centralized application configuration.
def get_database_connection():
    return psycopg.connect(
        host=config.POSTGRES_HOST,
        port=config.POSTGRES_PORT,
        dbname=config.POSTGRES_DB,
        user=config.POSTGRES_USER,
        password=config.POSTGRES_PASSWORD,
    )
