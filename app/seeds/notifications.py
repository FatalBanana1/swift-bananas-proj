from app.models import db, Notification, environment, SCHEMA
from faker import Faker
from random import choice

faker = Faker()


def seed_notifications():
    workspaces = list(range(1, 35))
    projects = list(range(1, 80))
    tasks = list(range(1, 200))
    subtasks = list(range(1, 500))
    memberships = list(range(1, 15))
    for _ in range(25):
        temp1 = Notification(
            type=choice(["project"]),
            message=choice(
                [
                    f"Project Notification: User has assigned you to a project. {faker.text(max_nb_chars=80)}",
                    f"Project Notification: User has updated your project. {faker.text(max_nb_chars=80)}",
                ]
            ),
            type_id=choice(projects),
            workspace_id=choice(workspaces),
            read=choice([True, False]),
            creator_id=choice(memberships),
        )
        temp2 = Notification(
            type=choice(["task"]),
            message=choice(
                [
                    f"Task Notification: You have been assigned a task. {faker.text(max_nb_chars=80)}",
                    f"Task Notification: User has updated a task in your project. {faker.text(max_nb_chars=80)}",
                ]
            ),
            type_id=choice(tasks),
            workspace_id=choice(workspaces),
            read=choice([True, False]),
            creator_id=choice(memberships),
        )
        temp3 = Notification(
            type=choice(["subtask"]),
            message=choice(
                [
                    f"Subtask Notification: User has created a subtask in your project. {faker.text(max_nb_chars=80)}",
                    f"Task Notification: User has commented on your subtask. {faker.text(max_nb_chars=80)}",
                ]
            ),
            type_id=choice(subtasks),
            workspace_id=choice(workspaces),
            read=choice([True, False]),
            creator_id=choice(memberships),
        )
        temp4 = Notification(
            type=choice(["membership"]),
            message=choice(
                [
                    f"Member Notification: User has joined the workspace. {faker.text(max_nb_chars=80)}",
                    f"Member Notification: User has left the workspace. {faker.text(max_nb_chars=80)}",
                ]
            ),
            type_id=choice(memberships),
            workspace_id=choice(workspaces),
            read=choice([True, False]),
            creator_id=choice(memberships),
        )
        db.session.add_all([temp1, temp2, temp3, temp4])
        db.session.commit


def undo_notifications():
    if environment == "production":
        db.session.execute(
            f"TRUNCATE table {SCHEMA}.notifications_table RESTART IDENTITY CASCADE;"
        )
    else:
        db.session.execute("DELETE FROM notifications_table")

    db.session.commit()
