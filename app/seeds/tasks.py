from app.models import db, Task
from faker import Faker
from random import choice
from datetime import datetime, timedelta

faker = Faker()


def seed_tasks():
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
    temp1 = Task(
        title="Power Gem",
        avatar=choice(pics),
        status="At Risk",
        priority="High",
        public=True,
        due=faker.date_between(start_date=start_date, end_date=end_date),
        project_id=1,
        creator_id=81,
        position=10,
        assignee_id=82,
        section="Stone Hunt",
    )
    db.session.add(temp1)

    num = list(range(2, 120))
    users = list(range(1, 15))
    for i in range(1, 300):
        temp = Task(
            title=faker.text(max_nb_chars=40)[:-1],
            about=faker.text(max_nb_chars=140),
            avatar=choice(pics),
            status=choice(["On Track", "At Risk", "Off Track"]),
            priority=choice(["High", "Medium", "Low"]),
            public=True,
            due=faker.date_between(start_date=start_date, end_date=end_date),
            project_id=choice(num),
            creator_id=choice(users),
            position=i+50,
            assignee_id=choice(users),
            section=faker.word(),
        )
        db.session.add(temp)
