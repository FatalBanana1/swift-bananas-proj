from flask.cli import AppGroup
from .users import seed_users, undo_users
from .memberships import seed_memberships, undo_memberships
from .workspaces import seed_workspaces, undo_workspaces
from .projects import seed_projects, undo_projects
from .tasks import seed_tasks, undo_tasks
from .subtasks import seed_subtasks, undo_subtasks
from .notifications import seed_notifications, undo_notifications
from .comments import seed_comments, undo_comments
from .likes import seed_likes, undo_likes

from app.models.db import db, environment, SCHEMA

# Creates a seed group to hold our commands
# So we can type `flask seed --help`
seed_commands = AppGroup("seed")


# Creates the `flask seed all` command
@seed_commands.command("all")
def seed():
    if environment == "production":
        undo_memberships()
        undo_notifications()
        undo_likes()
        undo_comments()
        undo_subtasks()
        undo_tasks()
        undo_projects()
        undo_workspaces()
        undo_users()
    seed_users()
    seed_workspaces()
    seed_projects()
    seed_tasks()
    seed_subtasks()
    seed_comments()
    seed_likes()
    seed_notifications()
    seed_memberships()


# Creates the `flask seed undo` command
@seed_commands.command("undo")
def undo():
    undo_notifications()
    undo_likes()
    undo_comments()
    undo_projects()
    undo_subtasks()
    undo_tasks()
    undo_memberships()
    undo_workspaces()
    undo_users()
