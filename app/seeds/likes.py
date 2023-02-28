from app.models import db, Like, environment, SCHEMA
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
    db.session.commit


def undo_likes():
    if environment == "production":
        db.session.execute(
            f"TRUNCATE table {SCHEMA}.likes_table RESTART IDENTITY CASCADE;"
        )
    else:
        db.session.execute("DELETE FROM likes_table")

    db.session.commit()
