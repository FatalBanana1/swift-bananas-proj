from flask import Flask, Blueprint, request, redirect
from flask_login import login_required, current_user
from sqlalchemy import or_, and_
from app.models import db, Project, Comment
from .workspace_routes import workspace_routes

# from app.forms import ProjectForm


#  url_prefix="/api/projects
project_routes = Blueprint("projects", __name__)

# GET ALL by workspace id
@project_routes.route("/<int:workspace_id>")
@login_required
def get_all_projects(workspace_id):
    data = Project.query.filter(Project.workspace_id == workspace_id).all()

    if len(data) > 0:
        projects = []
        for proj in data:
            proj = proj.to_dict_project()
            projects.append(proj)
        return {"projects": projects}, 200
    else:
        return {"errors": ["User has no projects."]}

    # if data:
    #     return {"projects": [el.to_dict_project() for el in data]}, 200
    # else:
    #     return {"errors": ["Could not find project."]}


# # GET BY USER ID
# @project_routes.route("/user")
# @login_required
# def users_servers():
#     # get list of all the server memberships to the current user
#     data = current_user.server_memberships
#     if len(data) > 0:
#         servers = [membership.server for membership in data]
#         return {"servers": [server.to_dict() for server in servers]}, 200
#     else:
#         return {"errors": ["User has no servers"]}


# # CREATE SERVER
# @project_routes.route("/", methods=["POST"])
# @login_required
# def create_server():
#     userId = int(current_user.id)
#     form = ServerForm()
#     form["csrf_token"].data = request.cookies["csrf_token"]
#     if form.validate_on_submit():
#         server = Server(
#             name=form.data["name"],
#             owner_id=int(current_user.id),
#             icon_url=form.data["icon_url"],
#             description=form.data["description"],
#         )
#         # print("SERVER", server, server.to_dict())
#         channel = Channel(
#             name="general",
#             # server_id = server.id,
#             category="Main",
#             is_private=False,
#         )
#         member = ServerMember(
#             user_id=userId,
#             # server_id = server.id,
#             nickname=current_user.username,
#             role="owner",
#         )
#         db.session.add(server)
#         db.session.add(channel)
#         db.session.add(member)

#         server.channels.append(channel)
#         server.server_members.append(member)

#         db.session.commit()
#         return {"server": server.to_dict()}, 201
#     return {"errors": ["Could not complete request"]}


# # UPDATE SERVER
# @project_routes.route("/<int:id>", methods=["PUT"])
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
# @project_routes.route("/<int:id>", methods=["DELETE"])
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


# @project_routes.route("/<int:id>")
# @login_required
# def server(id):
#     data = Server.query.get(id)
#     return data.to_dict()
