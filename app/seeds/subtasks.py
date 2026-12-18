from app.models import db, Subtask
from datetime import datetime, timedelta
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
    start_date = datetime.now()
    end_date = start_date + timedelta(weeks=100)
    num = list(range(2, 290))
    users = list(range(1, 15))
    for i in range(1, 800):
        temp = Subtask(
            title=faker.text(max_nb_chars=40)[:-1],
            about=faker.text(max_nb_chars=140),
            avatar=choice(pics),
            status=choice(["On Track", "At Risk", "Off Track"]),
            priority=choice(["High", "Medium", "Low"]),
            public=True,
            complete=choice([True, False]),
            due=faker.date_between(start_date=start_date, end_date=end_date),
            task_id=choice(num),
            position=i+50,
            creator_id=choice(users),
            assignee_id=choice(users),
        )
        db.session.add(temp)
    for i in range(1, 120):
        temp = Subtask(
            title=faker.text(max_nb_chars=40)[:-1],
            about=faker.text(max_nb_chars=140),
            avatar=choice(pics),
            status=choice(["On Track", "At Risk", "Off Track"]),
            priority=choice(["High", "Medium", "Low"]),
            public=False,
            complete=choice([True, False]),
            due=faker.date_between(start_date=start_date, end_date=end_date),
            task_id=choice(num),
            position=i+50,
            creator_id=82,
            assignee_id=82,
        )
        db.session.add(temp)
