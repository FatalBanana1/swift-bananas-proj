import click
from flask.cli import AppGroup
from sqlalchemy import text

from app.models import db, User, environment, SCHEMA, Workspace
from .users import seed_users
from .memberships import seed_memberships
from .workspaces import seed_workspaces
from .projects import seed_projects
from .tasks import seed_tasks
from .subtasks import seed_subtasks
from .notifications import seed_notifications
from .comments import seed_comments
from .likes import seed_likes

seed_commands = AppGroup("seed")


@seed_commands.command("all")
def seed():
    """Insert the linked demo data only once, in a single transaction."""
    with db.session.begin():
        if db.session.query(User.id).first():
            click.echo("Users already exist. Skipping demo data.")
            return
        click.echo("Creating Swift demo data...")
        for populate in (
            seed_users, seed_workspaces, seed_projects, seed_tasks, seed_subtasks,
            seed_comments, seed_likes, seed_memberships, seed_notifications,
        ):
            populate()
            db.session.flush()
            if populate is seed_workspaces:
                # The original fixture uses these IDs throughout its relationships.
                if (User.query.filter_by(email="hammertime@gmail.com").one().id != 82
                        or db.session.get(Workspace, 39) is None
                        or db.session.get(Workspace, 39).name != "Swift Official"):
                    raise click.ClickException("Demo data requires a fresh database.")
    click.echo("Swift demo data is ready.")


@seed_commands.command("undo")
@click.confirmation_option(prompt="Remove ALL Swift data, including your own changes?")
def undo():
    """Explicitly clear data in dependency order."""
    with db.session.begin():
        if environment == "production":
            names = ", ".join(f'"{SCHEMA}"."{t.name}"' for t in db.metadata.sorted_tables)
            db.session.execute(text(f"TRUNCATE TABLE {names} RESTART IDENTITY"))
        else:
            for table in reversed(db.metadata.sorted_tables):
                db.session.execute(table.delete())
