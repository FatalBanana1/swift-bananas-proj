"""Resolve access from the signed-in user and the resource stored in the database."""
from flask import abort
from flask_login import current_user

from app.models import Membership, db


def require(condition, status=403):
    if not condition:
        abort(status)


def record(model, key):
    if not key:
        abort(400)
    item = db.session.get(model, key)
    require(item is not None, 404)
    return item


def membership(workspace_id):
    return Membership.query.filter_by(
        user_id=current_user.id, workspace_id=workspace_id, approval=True
    ).first()


def role(workspace_id, allowed=("Owner", "Edit", "View")):
    member = membership(workspace_id)
    require(member and member.access in allowed)
    return member.access


def visible(item):
    return item.public or item.creator_id == current_user.id


def project_role(project):
    require(visible(project))
    return role(project.workspace_id)


def task_access(task):
    require(visible(task))
    project = task.project_task
    require(project_role(project) in ("Owner", "Edit"))
    return project


def comment_access(comment, write=False):
    author = comment.creator_id == current_user.id
    if comment.project_id:
        access = project_role(comment.comment_project)
    elif comment.workspace_id:
        access = role(comment.workspace_id)
    else:
        require(author)
        return
    if write:
        require(author or access == "Owner")
