from app.models import db, Workspace, environment, SCHEMA
from faker import Faker
import random
from random import choice

faker = Faker()
categories = [
    "Arts",
    "Business",
    "Community",
    "Dancing",
    "Education",
    "Games",
    "Health",
    "Hobbies",
    "Politics",
    "Music",
    "Family",
    "Pets",
    "Religion",
    "Science",
    "Social",
    "Sports",
    "Support",
    "Technology",
    "Travel",
    "Writing",
]


def seed_workspaces():
    for _ in range(38):
        temp = Workspace(
            name=faker.text(max_nb_chars=40)[:-1],
            about=faker.text(max_nb_chars=150),
            public=choice([True, False]),
            pinned=choice([True, False]),
            category=choice(categories),
            creator_id=81,
        )
        db.session.add(temp)
    db.session.commit

    w1 = Workspace(
        name="The Avengers",
        about="Making the world a better place. The heroes you needed but never wanted.",
        pinned=choice([True, False]),
        creator_id=82,
    )

    db.session.add_all([w1])
    db.session.commit()


def undo_workspaces():
    if environment == "production":
        db.session.execute(
            f"TRUNCATE table {SCHEMA}.workspaces_table RESTART IDENTITY CASCADE;"
        )
    else:
        db.session.execute("DELETE FROM workspaces_table")

    db.session.commit()
