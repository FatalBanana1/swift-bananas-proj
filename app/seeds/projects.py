from app.models import db, Project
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
    temp1 = Project(
        title="Finding the Stones",
        about="Help us find those stones ASAP!",
        template="checklist",
        workspace_id=40,
        creator_id=82,
        status="Searching",
        icon="https://nerdbot.com/ezoimgfmt/lh3.googleusercontent.com/gWv8X5LQdfp3C2i4nVYECYB9byNDnzhpG57lIhZauDMYnB0NpgFWOh9mpAkkXHK1ukzgVaFS7XOYuj-bQARTWZH6H4iXLEchGUFi74mbMVbbMxtgcAubHppYpInT_l0RRwqqCjb9?ezimgfmt=rs:372x279/rscb1/ngcb1/notWebP",
        pinned=True,
    )
    db.session.add(temp1)
    num = list(range(1, 39))
    users = list(range(1, 15))
    for _ in range(1, 120):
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
