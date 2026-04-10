from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .db import quiz_collection, users, polls, results


# LOGIN
@csrf_exempt
def login(request):
    data = json.loads(request.body)
    user = users.find_one(data)
    
    if user:
        return JsonResponse({"status": "success"})
    return JsonResponse({"status": "fail"})


# CREATE QUIZ
@csrf_exempt
def create_quiz(request):
    data = json.loads(request.body)
    quiz_collection.insert_one(data)
    return JsonResponse({"message": "Quiz Created"})


# GET QUIZ
def get_quiz(request):
    quiz = list(quiz_collection.find({}, {"_id": 0}))
    return JsonResponse({"quiz": quiz})


# SUBMIT QUIZ + SAVE RESULT
@csrf_exempt
def submit_quiz(request):
    data = json.loads(request.body)

    score = 0
    for q in data["questions"]:
        if q["selected"] == q["correct"]:
            score += 1

    # SAVE student result
    results.insert_one({
        "name": data["name"],
        "score": score,
        "total": len(data["questions"])
    })

    return JsonResponse({"score": score})


# GET RESULTS (TEACHER VIEW)
def get_results(request):
    data = list(results.find({}, {"_id": 0}))
    return JsonResponse({"results": data})


# ANALYTICS (TOTAL STUDENTS)
def analytics(request):
    total = results.count_documents({})
    return JsonResponse({"total_participation": total})


# CREATE POLL
@csrf_exempt
def create_poll(request):
    data = json.loads(request.body)
    polls.insert_one(data)
    return JsonResponse({"message": "Poll created"})


# GET POLL
def get_poll(request):
    poll = list(polls.find({}, {"_id": 0}))
    return JsonResponse({"poll": poll})