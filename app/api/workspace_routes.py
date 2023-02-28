from flask import Flask, Blueprint, request, redirect
from sqlalchemy import or_, and_, select
from flask_login import login_required, current_user
from app.models import db, Workspace, Membership, Notification, Comment
from ..forms import WorkspaceForm

# from app.forms import WorkspaceForm


#  url_prefix="/api/workspaces
workspace_routes = Blueprint("workspaces", __name__)

# /api/workspaces


# GET ALL
@workspace_routes.route("/")
@login_required
def get_all_workspaces():
    data = Workspace.query.all()
    if data:
        workspaces = []
        for wk in data:
            wk = wk.to_dict()

            workspaces.append(wk)
        return {"allWorkspaces": workspaces}, 200
    else:
        return {"errors": ["User has no workspaces."]}


# GET Details
@workspace_routes.route("/<int:id>")
@login_required
def get_workspace_details(id):
    data = Workspace.query.get(id)
    # if data:
    #     return {"workspace": data.to_dict()}, 200
    # else:
    #     return {"errors": ["User has no servers"]}
    if data:
        return {"workspace": data.to_dict()}, 200
    else:
        return {"errors": ["Workspace not found."]}, 404


# GET BY **CURRENT** USER ID
@workspace_routes.route("/user")
@login_required
def get_curr_workspaces():
    # page = int(request.args.get("page", 1))
    # per_page = int(request.args.get("page", 10))
    # data = Membership.query.filter(Membership.user_id == current_user.id).paginate(
    #     page, per_page, False
    # )
    # data = Workspace.query.filter(Workspace.team.user_id == current_user.id).all()
    data = Membership.query.filter(Membership.user_id == current_user.id).all()

    if data:
        workspaces = []
        for el in data:
            # temp = el.favorite
            if el.favorite == True:
                new = el.workspace_members.to_dict()
                workspaces.append(new)
        return {"workspaces": workspaces}, 200
    else:
        return {"errors": ["User has no workspaces."]}


# CREATE
@workspace_routes.route("/", methods=["POST"])
@login_required
def create_workspace():
    userId = int(current_user.id)
    form = WorkspaceForm()
    form["csrf_token"].data = request.cookies["csrf_token"]

    if form.validate_on_submit():
        data = Workspace(
            name=form.data["name"],
            creator_id=int(current_user.id),
            about=form.data["description"],
        )
        if form.data["about"]:
            data["about"] = form.data["about"]
        db.session.add(data)
        db.session.commit()
        return {"workspace": data.to_dict()}, 201
    return {"errors": ["Could not complete request."]}


# not_disabled: { workspace: { 1, 2, 3}, project:{1, 2, 3}, task:{1, 2}, membership:{}}


# # UPDATE SERVER
# @workspace_routes.route("/<int:id>", methods=["PUT"])
# @login_required
# def update_server(id):
#     form = ServerForm()
#     form["csrf_token"].data = request.cookies["csrf_token"]
#     server = Server.query.get(id)
#     userId = int(current_user.id)
#     if userId != server.owner_id:
#         return {"errors": ["Unauthorized"]}, 400
#     if server:
#         server.name = form.data["name"]
#         server.icon_url = form.data["icon_url"]
#         server.description = form.data["description"]

#         db.session.commit()
#         return {"server": server.to_dict()}


# # DELETE SERVER
# @workspace_routes.route("/<int:id>", methods=["DELETE"])
# @login_required
# def delete_server(id):
#     server = Server.query.get(id)
#     userId = int(current_user.id)
#     temp = server
#     if userId != server.owner_id:
#         return {"errors": ["Unauthorized"]}, 400
#     if server:
#         db.session.delete(server)
#         db.session.commit()
#     return {"server": temp.to_dict()}


# # @workspace_routes.route("/<int:id>")
# # @login_required
# # def server(id):
# #     data = Server.query.get(id)
# #     return data.to_dict()


# OLD CODE
# fav_workspaces = Like.query.filter(
#     and_(
#         Like.type == "workspace",
#         Like.creator_id == current_user.id,
#         Like.Like == True,
#     ),
# ).all()
# if fav_workspaces:
#     dit = {}
#     for fav in fav_workspaces:
#         dit[fav.type_id] = fav.to_dict()
#     wk["workspaces"]["fav_workspaces"] = dit

# subquery = session.query(Apartments.id).filter(Apartments.postcode==2000).subquery()
# query = session.query(Residents).filter(Residents.apartment_id.in_(subquery))


# subquery = (
#     db.session.query(Like.type_id)
#     .filter(
#         Like.type == "workspace",
#         Like.creator_id == current_user.id,
#         Like.Like == True,
#     )
#     .subquery()
# )

# data = Workspace.query.filter(Workspace.id.in_(subquery)).limit(5).all()
