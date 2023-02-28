from app.models import db, Project, environment, SCHEMA
from faker import Faker
from random import choice

faker = Faker()

icons = [
    "https://cdn-icons-png.flaticon.com/512/3845/3845763.png",
    "https://cdn-icons-png.flaticon.com/512/9172/9172416.png",
    "https://cdn-icons-png.flaticon.com/512/3845/3845874.png",
    "https://cdn-icons-png.flaticon.com/512/3845/3845829.png",
    "https://cdn-icons-png.flaticon.com/512/3845/3845877.png",
    "https://cdn-icons-png.flaticon.com/512/3845/3845864.png",
    "https://cdn-icons-png.flaticon.com/512/3845/3845871.png",
    "https://cdn-icons-png.flaticon.com/512/3845/3845880.png",
    "https://cdn-icons-png.flaticon.com/512/3845/3845851.png",
]


def seed_projects():
    num = list(range(1, 39))
    users = list(range(1, 15))
    for _ in range(1, 80):
        temp = Project(
            title=faker.text(max_nb_chars=40)[:-1],
            about=faker.text(max_nb_chars=140),
            template=choice(["general", "checklist", "markdown-note", "image-note"]),
            workspace_id=choice(num),
            creator_id=choice(users),
            status=faker.text(max_nb_chars=150),
            icon=choice(icons),
            pinned=choice([True, False]),
        )
        db.session.add(temp)
        db.session.commit


def undo_projects():
    if environment == "production":
        db.session.execute(
            f"TRUNCATE table {SCHEMA}.projects_table RESTART IDENTITY CASCADE;"
        )
    else:
        db.session.execute("DELETE FROM projects_table")
    db.session.commit()

    # w1 = Project(
    #     title=faker.text(max_nb_chars=40)[:-1],
    #     about=faker.text(max_nb_chars=160),
    #     template=choice([True, False]),
    #     icon=choice(icons),
    #     workspace_id=choice(num),
    #     status=faker.text(max_nb_chars=150),
    #     pinned=choice([True, False]),
    # )

    # db.session.add_all([w1])
    # db.session.commit()
