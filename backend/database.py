from pymongo import MongoClient
from pymongo.server_api import ServerApi
import os
from dotenv import load_dotenv, find_dotenv

load_dotenv(find_dotenv())

# Get MongoDB URI from environment variable
MONGODB_URI = os.getenv("MONGODB_URI")
if not MONGODB_URI:
    raise RuntimeError(
        "Missing MONGODB_URI environment variable. "
        "Create a backend/.env file or set MONGODB_URI in your environment."
    )

DATABASE_NAME = os.getenv("MONGODB_DB", "roof_hunt_db")

# Create MongoDB client
client = MongoClient(MONGODB_URI, server_api=ServerApi('1'), connectTimeoutMS=10000)

# Get database
db = client[DATABASE_NAME]

# Collections
properties_collection = db["properties"]

# Verify connection
def check_connection():
    try:
        client.admin.command('ping')
        print("✓ Successfully connected to MongoDB!")
        return True
    except Exception as e:
        print(f"✗ Failed to connect to MongoDB: {e}")
        return False

# Close connection
def close_connection():
    client.close()
    print("MongoDB connection closed")
