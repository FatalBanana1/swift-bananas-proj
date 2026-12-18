from app.models import db, Membership
from faker import Faker
from random import choice

faker = Faker()


def seed_memberships():
    for work in range(1, 40):
        for user in range(1, 15):
            temp = Membership(
                workspace_id=work,
                user_id=user,
                access="Edit",
                approval=True,
            )
            db.session.add(temp)
        for user2 in range(83, 92):
            if user2 != 81 or user2 != 82 or user2 != 93 or user2 != 92:
                temp = Membership(
                    workspace_id=work,
                    user_id=user2,
                    access=faker.word(ext_word_list=["View", "Edit", "Owner"]),
                    approval=True,
                )
                db.session.add(temp)
        for _ in range(1, 10):
            temp = Membership(
                workspace_id=choice(list(range(1, 30))),
                user_id=choice(list(range(20, 74))),
                access="View",
                approval=choice([True, False]),
            )
            db.session.add(temp)
        if work != 39 and work != 40:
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
    t3 = Membership(
        workspace_id=39,
        user_id=81,
        access="Owner",
        approval=True,
        favorite=True,
    )
    t4 = Membership(
        workspace_id=39,
        user_id=82,
        access="Edit",
        approval=True,
        favorite=True,
    )
    t5 = Membership(
        workspace_id=40,
        user_id=81,
        access="Owner",
        approval=True,
        favorite=True,
    )
    t6 = Membership(
        workspace_id=40,
        user_id=82,
        access="Edit",
        approval=True,
        favorite=True,
    )
    db.session.add_all([t3, t4, t5, t6])
