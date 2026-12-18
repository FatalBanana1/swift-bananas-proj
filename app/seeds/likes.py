from app.models import db, Like
from faker import Faker
from random import choice

faker = Faker()


def seed_likes():
    users = list(range(1, 15))
    comments = list(range(1, 600))
    for _ in range(700):
        temp1 = Like(
            comment_id=choice(comments),
            # award=choice(["gold", "silver", "bronze"]),
            creator_id=choice(users),
        )
        db.session.add(temp1)
