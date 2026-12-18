from app.models import db, Comment
from faker import Faker
from random import choice

faker = Faker()


def seed_comments():
    users = list(range(1, 15))
    workspaces = list(range(1, 39))
    projects = list(range(2, 120))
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
            message=faker.text(max_nb_chars=150),
            creator_id=82,
        )
        db.session.add_all([temp1, temp2, temp3])
