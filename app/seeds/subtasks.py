from app.models import db, Subtask, environment, SCHEMA
from faker import Faker
from random import choice

faker = Faker()


def seed_subtasks():
    pics = [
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
    start_date = "-30y"  # 30 years ago from today
    end_date = "today"
    num = list(range(1, 290))
    users = list(range(1, 15))
    for i in range(1, 900):
        temp = Subtask(
            title=faker.text(max_nb_chars=40)[:-1],
            about=faker.text(max_nb_chars=140),
            avatar=choice(pics),
            status=choice(["On Track", "At Risk", "Off Track"]),
            priority=choice(["High", "Medium", "Low"]),
            public=choice([True, False]),
            complete=choice([True, False]),
            due=faker.date_between(start_date=start_date, end_date=end_date),
            task_id=choice(num),
            position=i,
            creator_id=choice(users),
            assignee_id=choice(users),
        )
        db.session.add(temp)
    db.session.commit


def undo_subtasks():
    if environment == "production":
        db.session.execute(
            f"TRUNCATE table {SCHEMA}.subtasks_table RESTART IDENTITY CASCADE;"
        )
    else:
        db.session.execute("DELETE FROM subtasks_table")

    db.session.commit()
