from app.models import db, Comment, environment, SCHEMA
from faker import Faker
from random import choice

faker = Faker()


def seed_comments():
    users = list(range(1, 93))
    workspaces = list(range(1, 40))
    projects = list(range(1, 80))
    for _ in range(300):
        temp1 = Comment(
            workspace_id=choice(workspaces),
            pinned=choice([True, False]),
            message=faker.text(max_nb_chars=150),
            creator_id=choice(users),
        )
        temp2 = Comment(
            project_id=choice(projects),
            pinned=choice([True, False]),
            message=faker.text(max_nb_chars=150),
            creator_id=choice(users),
        )
        temp3 = Comment(
            project_id=choice(projects),
            pinned=choice([True, False]),
            public=choice([True, False]),
            message=faker.text(max_nb_chars=150),
            creator_id=82,
        )
        db.session.add_all([temp1, temp2, temp3])
    db.session.commit


def undo_comments():
    if environment == "production":
        db.session.execute(
            f"TRUNCATE table {SCHEMA}.comments_table RESTART IDENTITY CASCADE;"
        )
    else:
        db.session.execute("DELETE FROM comments_table")

    db.session.commit()
