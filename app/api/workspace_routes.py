from flask import Flask, Blueprint, request, redirect
from sqlalchemy import or_, and_, select, desc
from flask_login import login_required, current_user
from app.models import db, Workspace, Membership, Project, Notification, Comment
from ..forms import WorkspaceForm
from .access import role, require, record

# from app.forms import WorkspaceForm


#  url_prefix="/api/workspaces
workspace_routes = Blueprint("workspaces", __name__)

# /api/workspaces


# GET ALL
@workspace_routes.route("")
@login_required
def get_all_workspaces():
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 10, type=int)
    data = Workspace.query.order_by(desc(Workspace.created_at)).paginate(
        page=page, per_page=per_page
    )
    total = Workspace.query.count()
    return {
        "allWorkspaces": [el.to_dict_curr() for el in data.items],
        "page": page,
        "total": total,
    }, 200


# GET - ***FAVS - ALL
@workspace_routes.route("/favs/all")
@login_required
def get_ALL_FAV_workspaces():
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 10, type=int)
    data = (
        Membership.query.filter(
            and_(Membership.user_id == current_user.id, Membership.favorite == True)
        )
        .order_by(desc(Membership.created_at))
        .paginate(page=page, per_page=per_page)
    )
    total = Membership.query.filter(
        and_(Membership.user_id == current_user.id, Membership.favorite == True)
    ).count()
    workspaces = []
    for el in data.items:
        new = el.workspace_members.to_dict_curr()
        workspaces.append(new)
    return {
        "allWorkspaces": workspaces,
        "page": page,
        "total": total,
    }, 200


# GET - FAVS - TOP 5
@workspace_routes.route("/favs")
@login_required
def get_FAV_workspaces():
    data = (
        Membership.query.filter(
            and_(Membership.user_id == current_user.id, Membership.favorite == True)
        )
        .order_by(desc(Membership.created_at))
        .limit(5)
        .all()
    )
    workspaces = []
    for el in data:
        new = el.workspace_members.to_dict_curr()
        workspaces.append(new)
    return {"allWorkspaces": workspaces}, 200


# GET BY **CURRENT** USER ID
@workspace_routes.route("/user")
@login_required
def get_curr_workspaces():
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 10, type=int)
    data = (
        Membership.query.filter(Membership.user_id == current_user.id)
        .order_by(desc(Membership.created_at))
        .paginate(page=page, per_page=per_page)
    )
    total = Membership.query.filter(Membership.user_id == current_user.id).count()
    workspaces = []
    for el in data.items:
        new = el.workspace_members.to_dict_curr()
        workspaces.append(new)
    return {
        "allWorkspaces": workspaces,
        "page": page,
        "total": total,
    }, 200


# GET Details
@workspace_routes.route("/<int:id>")
@login_required
def get_workspace_details(id):
    data = db.session.get(Workspace, id)
    if data:
        return {"workspace": data.to_dict()}, 200
    else:
        return {"errors": ["Workspace not found."]}, 404


# CREATE
@workspace_routes.route("/", methods=["POST"])
@login_required
def create_workspace():
    errors = []
    user = int(current_user.id)
    data = request.get_json()
    form = WorkspaceForm()
    form["csrf_token"].data = request.cookies.get("csrf_token")

    if form.validate_on_submit() and len(errors) < 1:
        if data["public_workspace"] == "true":
            data["public_workspace"] = True
        if data["public_project"] == "true":
            data["public_project"] = True
        if data["public_workspace"] == "false":
            data["public_workspace"] = False
        if data["public_project"] == "false":
            data["public_project"] = False

        require(form.title.data and form.title.data.strip(), 400)
        data1 = Workspace(
            name=form.data["name"],
            creator_id=user,
            public=data["public_workspace"],
            category=data["category"],
        )
        db.session.add(data1)
        db.session.flush()

        data2 = Project(
            title=form.data["title"],
            creator_id=user,
            workspace_id=data1.id,
            public=data["public_project"],
        )

        data3 = Membership(
            user_id=user,
            access="Owner",
            approval=True,
            workspace_id=data1.id,
        )
        db.session.add_all([data2, data3])
        db.session.commit()

        return {"workspace": data1.to_dict()}, 201
    else:
        return {"errors": errors}


# DELETE
@workspace_routes.route("/<int:id>", methods=["DELETE"])
@login_required
def delete_workspace(id):
    data = record(Workspace, id)
    role(id, ("Owner",))
    temp = data
    if data:
        db.session.delete(data)
        db.session.commit()
        return {"workspace": temp.to_dict_delete()}, 200
    else:
        return {"errors": "Workspace was not found!"}


# UPDATE
@workspace_routes.route("/<int:id>", methods=["PUT"])
@login_required
def update_workspace(id):
    errors = []
    # user = int(current_user.id)
    data = request.get_json()
    form = WorkspaceForm()
    form["csrf_token"].data = request.cookies.get("csrf_token")

    # error handling
    wk = record(Workspace, id)
    role(id, ("Owner",))

    if form.validate_on_submit() and len(errors) < 1 and wk:
        # if data["public"] == "true":
        #     data["public"] = True
        # if data["public"] == "false":
        #     data["public"] = False

        wk.name = form.data["name"]
        wk.about = data["about"]
        wk.public = data["public"]
        wk.category = data["category"]
        db.session.commit()
        return {"workspace": wk.to_dict()}, 201
    else:
        return {"errors": "Workspace was not found!"}, 404
