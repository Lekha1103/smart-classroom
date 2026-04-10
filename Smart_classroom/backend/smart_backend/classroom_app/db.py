from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["smart_classroom_db"]

quiz_collection = db["quizzes"]
users = db["users"]
polls=db["polls"]
results = db["results"]
