import csv
import random
from datetime import datetime, timedelta

def generate_reviews(num_reviews=100):
    ratings = [1, 2, 3, 4, 5]
    authors = ["김철수", "이영희", "박지민", "최동현", "정수진", "강민호", "윤서연", "임재범", "한소희", "오세훈"]
    products = ["무선 이어폰", "게이밍 마우스", "기계식 키보드", "스마트워치", "노트북 거치대", "보조배터리", "C타입 허브", "모니터 암", "데스크 패드", "웹캠"]
    
    positive_titles = ["정말 좋아요!", "강추합니다", "생각보다 괜찮네요", "배송도 빠르고 만족합니다", "가성비 최고"]
    negative_titles = ["실망입니다", "그냥 그래요", "배송이 너무 느려요", "고장이 금방 나네요", "별로 추천하고 싶지 않네요"]
    
    positive_contents = [
        "디자인이 너무 예쁘고 성능도 만족스럽습니다.",
        "가성비가 정말 훌륭한 제품인 것 같아요.",
        "친구한테 선물해줬는데 너무 좋아하네요.",
        "사용하기 편리하고 마감 처리도 깔끔합니다.",
        "배송이 하루만에 왔어요. 역시 믿고 구매합니다."
    ]
    negative_contents = [
        "생각보다 크기가 작아서 당황했네요.",
        "성능이 기대에 못 미치는 것 같습니다.",
        "포장 상태가 좋지 않아서 기분이 좀 그랬어요.",
        "소음이 생각보다 심한 편입니다.",
        "기능은 괜찮은데 가격이 좀 비싼 느낌이네요."
    ]

    reviews = []
    start_date = datetime(2024, 1, 1)
    
    for i in range(1, num_reviews + 1):
        rating = random.choice(ratings)
        author = random.choice(authors) + str(random.randint(10, 99))
        date = (start_date + timedelta(days=random.randint(0, 500))).strftime("%Y-%m-%d")
        helpful_votes = random.randint(0, 50)
        verified_puchase = random.choice(["TRUE", "FALSE"])
        
        if rating >= 4:
            title = random.choice(positive_titles)
            content = random.choice(positive_contents)
        else:
            title = random.choice(negative_titles)
            content = random.choice(negative_contents)
            
        reviews.append({
            "id": i,
            "rating": rating,
            "title": title,
            "content": content,
            "author": author,
            "date": date,
            "helpful_votes": helpful_votes,
            "verified_puchase": verified_puchase
        })
    
    return reviews

def save_to_csv(reviews, filename):
    keys = reviews[0].keys()
    with open(filename, 'w', newline='', encoding='utf-8-sig') as output_file:
        dict_writer = csv.DictWriter(output_file, fieldnames=keys)
        dict_writer.writeheader()
        dict_writer.writerows(reviews)

if __name__ == "__main__":
    import os
    os.makedirs("sample", exist_ok=True)
    reviews = generate_reviews(100)
    save_to_csv(reviews, "sample/review.csv")
    print("Successfully created sample/review.csv with 100 rows.")
