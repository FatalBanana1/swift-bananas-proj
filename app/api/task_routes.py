from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

from flask import Blueprint, request
from flask_login import current_user, login_required

from app.models import db, Task, Project, Subtask, Membership
from app.forms import TaskForm, SubtaskForm
from .access import record, require, project_role, task_access, visible

task_routes = Blueprint("tasks", __name__)


def parse_due(value):
    if value is None or value == "":
        return None
    require(isinstance(value, str), 400)
    try:
        if "," in value:
            return parsedate_to_datetime(value).astimezone(timezone.utc).replace(tzinfo=None)
        return datetime.strptime(value, "%Y-%m-%dT%H:%M")
    except (TypeError, ValueError, OverflowError):
        require(False, 400)


def task_fields(model):
    form = TaskForm() if model is Task else SubtaskForm()
    form.csrf_token.data = request.cookies.get("csrf_token")
    require(form.validate_on_submit() and form.title.data.strip(), 400)
    data = request.get_json()
    require(data.get("public") in (True, False, "true", "false"), 400)
    return data, form.title.data.strip(), data["public"] in (True, "true")


def assign_fields(item, data, project):
    if "assignee" in data:
        assignee = (data["assignee"] or {}).get("id")
        if assignee and assignee != item.assignee_id:
            require(Membership.query.filter_by(
                workspace_id=project.workspace_id, user_id=assignee, approval=True
            ).first())
        item.assignee_id = assignee or None
    # Leave the model default (or the saved priority on edit) intact for blank input.
    if data.get("priority") not in (None, ""):
        require(data["priority"] in ("Low", "Medium", "High"), 400)
        item.priority = data["priority"]
    for key in ("about", "status"):
        if key in data:
            setattr(item, key, data[key])


def create_item(model):
    data, title, public = task_fields(model)
    if model is Task:
        project = record(Project, data.get("project_id"))
        require(project_role(project) in ("Edit", "Owner"))
        parent = {"project_id": project.id}
    else:
        task = record(Task, data.get("task_id"))
        project = task_access(task)
        parent = {"task_id": task.id}
    last = db.session.query(db.func.max(model.position)).scalar() or 0
    item = model(title=title, creator_id=current_user.id, public=public,
                 due=parse_due(data.get("due")), position=last + 1, **parent)
    assign_fields(item, data, project)
    db.session.add(item)
    db.session.commit()
    return {"project": project.to_dict_project()}, 201


def modify_item(model, item_id):
    item = record(model, item_id)
    require(visible(item))
    project = task_access(item if model is Task else item.task)
    if request.method == "DELETE":
        db.session.delete(item)
        db.session.commit()
        return {"project": project.to_dict_project()}
    data, title, public = task_fields(model)
    require(item.creator_id == current_user.id or item.public == public)
    assign_fields(item, data, project)
    item.title = title
    item.public = public
    if "due" in data:
        item.due = parse_due(data["due"])
    was_complete = item.complete
    for key in ("complete", "position", "avatar"):
        if key in data:
            setattr(item, key, data[key])
    if model is Task and item.complete and data.get("complete_subtasks") is True:
        # Only the subtasks this user can see, matching the count they confirmed.
        for child in item.visible_subtasks():
            child.complete = True
    elif model is Subtask and was_complete and not item.complete:
        # A task can't stay done once one of its subtasks is reopened.
        item.task.complete = False
    db.session.commit()
    return {"project": project.to_dict_project()}, 201


@task_routes.post("/")
@login_required
def create_task():
    return create_item(Task)


@task_routes.route("/<int:id>", methods=["PUT", "DELETE"])
@login_required
def modify_task(id):
    return modify_item(Task, id)


def dashboard_tasks(assigned):
    # Rank tasks and subtasks together before limiting the dashboard to six rows.
    items = []
    uid = current_user.id
    for model in (Task, Subtask):
        query = model.query
        if model is Subtask:
            query = query.join(Task, Task.id == Subtask.task_id).filter(
                Task.public | (Task.creator_id == uid)
            )
        query = query.join(Project, Project.id == Task.project_id).filter(
            Project.public | (Project.creator_id == uid),
            model.public | (model.creator_id == uid),
            Project.workspace_id.in_(db.select(Membership.workspace_id).filter_by(
                user_id=uid, approval=True
            )),
        )
        if assigned:
            query = query.filter(model.assignee_id == uid, model.complete.is_(False))
            query = query.order_by(model.due.asc().nulls_last(), model.id)
        else:
            query = query.filter(model.creator_id == uid).order_by(model.created_at.desc())
        items.extend(query.limit(6).all())
    if assigned:
        items.sort(key=lambda item: (item.due is None, item.due, item.id))
    else:
        items.sort(key=lambda item: item.created_at, reverse=True)
    return {"tasks": [item.to_dict_priority() for item in items[:6]]}


@task_routes.get("/mytasks")
@login_required
def get_my_created_tasks():
    return dashboard_tasks(False)


@task_routes.get("/priority")
@login_required
def get_priority_tasks():
    return dashboard_tasks(True)


@task_routes.get("/workspaces")
@login_required
def get_recent_workspaces():
    recent = Membership.query.filter_by(user_id=current_user.id, approval=True).order_by(
        Membership.created_at.desc()
    ).limit(6)
    return {"workspaces": [m.to_dict_priority() for m in recent]}
