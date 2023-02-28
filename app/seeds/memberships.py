from app.models import db, Membership, environment, SCHEMA
from faker import Faker
from random import choice

faker = Faker()


def seed_memberships():
    for work in range(1, 29):
        for user in range(1, 15):
            temp = Membership(
                workspace_id=work,
                user_id=user,
                access="Edit",
                approval=True,
            )
            db.session.add(temp)
        db.session.commit
        for user in range(83, 92):
            if user != 81 or user != 82 or user != 93 or user != 92:
                temp = Membership(
                    workspace_id=work,
                    user_id=user,
                    access=faker.word(ext_word_list=["View", "Edit", "Owner"]),
                    approval=True,
                )
                db.session.add(temp)
            db.session.commit
        for user in range(1, 10):
            temp = Membership(
                workspace_id=choice(list(range(1, 30))),
                user_id=choice(list(range(20, 74))),
                access="View",
                approval=False,
            )
            db.session.add(temp)
        db.session.commit
        if work != 39:
            temp2 = Membership(
                workspace_id=work,
                user_id=82,
                access="Owner",
                favorite=choice([True, False]),
                approval=True,
            )
            temp3 = Membership(
                workspace_id=work,
                user_id=81,
                access="Edit",
                favorite=choice([True, False]),
                approval=True,
            )
            temp4 = Membership(
                workspace_id=work,
                user_id=92,
                access="Edit",
                favorite=choice([True, False]),
                approval=True,
            )
            temp5 = Membership(
                workspace_id=work,
                user_id=93,
                access="View",
                favorite=choice([True, False]),
                approval=True,
            )
            db.session.add_all([temp2, temp3, temp4, temp5])
            db.session.commit()
    t3 = Membership(
        workspace_id=39,
        user_id=81,
        access="Owner",
        approval=True,
    )
    t4 = Membership(
        workspace_id=39,
        user_id=82,
        access="Edit",
        approval=True,
    )
    db.session.add_all([t3, t4])
    db.session.commit()


def undo_memberships():
    if environment == "production":
        db.session.execute(
            f"TRUNCATE table {SCHEMA}.memberships_table RESTART IDENTITY CASCADE;"
        )
    else:
        db.session.execute("DELETE FROM memberships_table")

    db.session.commit()


# demo 1 = thor = 81 = owner everywhere except 29 = avengers > edit
# demo 2 = batman = 92 = edit only
# demo 3 = becky = 93 = view only

# 82 = ironman = owner = 39 = avengers

# add workspace for becky > easter egg

#
