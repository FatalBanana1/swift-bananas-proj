from flask import Flask, Blueprint, request, redirect
from flask_login import login_required, current_user
from sqlalchemy import or_, and_
from app.models import db, Project, Comment, Task, Subtask
from .access import record, project_role, require, role
from ..forms import ProjectForm


# from app.forms import ProjectForm


#  url_prefix="/api/projects
project_routes = Blueprint("projects", __name__)

# GET ALL by workspace id
@project_routes.route("/<int:id>")
@login_required
def get_all_projects(id):
    data = db.session.get(Project, id)
    if not data:
        return {"errors": ["Project not found"]}, 404
    project_role(data)
    return {"projects": [data.to_dict_project()]}, 200


# CREATE
@project_routes.route("/", methods=["POST"])
@login_required
def create_project():
    errors = []
    user = int(current_user.id)
    data = request.get_json()
    form = ProjectForm()
    form["csrf_token"].data = request.cookies.get("csrf_token")
    if form.validate_on_submit() and len(errors) < 1:
        if data["public"] == "true":
            data["public"] = True
        if data["public"] == "false":
            data["public"] = False

        access = role(data["workspace_id"], ("Owner", "Edit"))
        require(not data["public"] or access == "Owner")
        project = Project(
            title=form.data["title"],
            creator_id=user,
            workspace_id=data["workspace_id"],
            public=data["public"],
        )
        db.session.add(project)
        db.session.commit()
        return {"project": project.to_dict_project()}, 201
    else:
        return {"errors": errors}


# DELETE
@project_routes.route("/<int:id>", methods=["DELETE"])
@login_required
def delete_project(id):
    project = record(Project, id)
    access = project_role(project)
    require(access == "Owner" or (access == "Edit" and project.creator_id == current_user.id))
    temp = project
    # if data["access"] != "Owner":
    #     return {"errors": ["Unauthorized"]}, 401
    if project:
        db.session.delete(project)
        db.session.commit()
        return {"project": temp.to_dict_delete()}, 200
    else:
        return {"errors": "There was an error deleting the Project!"}, 404


# UPDATE
@project_routes.route("/<int:id>", methods=["PUT"])
@login_required
def update_project(id):
    errors = []
    # user = int(current_user.id)
    data = request.get_json()
    form = ProjectForm()
    form["csrf_token"].data = request.cookies.get("csrf_token")
    proj = record(Project, id)
    access = project_role(proj)
    require(access == "Owner" or (access == "Edit" and not proj.public and proj.creator_id == current_user.id))
    require(data["public"] == proj.public or access == "Owner")
    if form.validate_on_submit():
        if proj.public and not data["public"]:
            for task in proj.tasks:
                task.assignee_id = None
                for subtask in task.subtasks:
                    subtask.assignee_id = None
        proj.title = form.data["title"]
        proj.about = data["about"]
        proj.public = data["public"]
        proj.template = data["template"]
        proj.icon = data["icon"]
        proj.status = data["status"]
        proj.pinned = data["pinned"]
        proj.complete = data["complete"]
        db.session.commit()
        return {"project": proj.to_dict_project()}, 200
    else:
        return {"errors": "Workspace was not found!"}, 404
