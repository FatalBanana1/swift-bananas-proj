from flask import Blueprint, request
from flask_login import current_user, login_required

from app.models import Membership, Project, Workspace, db
from .access import record, require, role

membership_routes = Blueprint("memberships", __name__)


def protect_last_owner(member):
    if member.approval and member.access == "Owner":
        owners = Membership.query.filter_by(
            workspace_id=member.workspace_id, approval=True, access="Owner"
        ).count()
        require(owners > 1)


@membership_routes.put("/<int:id>")
@login_required
def edit_membership(id):
    member = record(Membership, id)
    data = request.get_json()
    if member.user_id == current_user.id:
        require(member.approval)
        require(data.get("access", member.access) == member.access)
        require(isinstance(data.get("favorite"), bool), 400)
        member.favorite = data["favorite"]
    else:
        role(member.workspace_id, ("Owner",))
        require(data.get("access") in ("Owner", "Edit", "View"), 400)
        if data["access"] != "Owner":
            protect_last_owner(member)
        member.access = data["access"]
        member.approval = True
    db.session.commit()
    return {"workspace": member.workspace_members.to_dict()}


@membership_routes.post("/")
@login_required
def create_membership():
    data = request.get_json()
    workspace = record(Workspace, data.get("workspace_id"))
    require(data.get("user_id") == current_user.id)
    existing = Membership.query.filter_by(workspace_id=workspace.id, user_id=current_user.id).first()
    require(existing is None, 409)
    member = Membership(user_id=current_user.id, workspace_id=workspace.id,
                        favorite=False, access="View", approval=False)
    db.session.add(member)
    db.session.commit()
    return {"workspace": workspace.to_dict()}, 201


@membership_routes.delete("/<int:id>")
@login_required
def delete_membership(id):
    member = record(Membership, id)
    if member.user_id != current_user.id:
        role(member.workspace_id, ("Owner",))
    protect_last_owner(member)
    workspace = member.workspace_members
    uid = member.user_id
    if member.approval:
        for project in workspace.projects:
            if project.creator_id == uid and not project.public:
                db.session.delete(project)
                continue
            for task in project.tasks:
                if task.creator_id == uid and not task.public:
                    db.session.delete(task)
                    continue
                if task.assignee_id == uid:
                    task.assignee_id = None
                for subtask in task.subtasks:
                    if subtask.creator_id == uid and not subtask.public:
                        db.session.delete(subtask)
                    elif subtask.assignee_id == uid:
                        subtask.assignee_id = None
    db.session.delete(member)
    db.session.commit()
    return {"workspace": workspace.to_dict()}
