from flask import Flask, Blueprint, request, redirect
from flask_login import login_required, current_user
from app.models import db, Comment

# from app.forms importCommentForm


#  url_prefix="/api/workspaces
comment_routes = Blueprint("comments", __name__)

# /api/comments
# /api/comments/workspaceId - workspaces
# /api/comments/workspaceId/projectId - projects

# GET ALL
@comment_routes.route("/<int:workspace_id>/<int:project_id>")
@login_required
def get_all_comments(workspace_id, project_id):
    if project_id > 0:
        data = Comment.query.filter(Comment.project_id == project_id).all()
        return {"comments": [el.to_dict() for el in data]}, 200
    elif workspace_id > 0:
        data = Comment.query.filter(Comment.workspace_id == workspace_id).all()
        return {"comments": [el.to_dict() for el in data]}, 200
    else:
        return {"errors": ["No comments were found"]}



# GET BY USER ID
@comment_routes.route("/user")
@login_required
def users_memberships():
    # get list of all the server memberships to the current user
    data = Comment.query.filter(Comment.user_id == current_user.id)
    if len(data) > 0:
        return {"comments": [el.to_dict() for el in data]}, 200
    else:
        return {"errors": ["User has no servers"]}


# CREATE
# @comment_routes.route("/", methods=["POST"])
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


# # UPDATE
# @comment_routes.route("/<int:id>", methods=["PUT"])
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


# # DELETE
# @comment_routes.route("/<int:id>", methods=["DELETE"])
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


# @comment_routes.route("/<int:id>")
# @login_required
# def server(id):
#     data = Server.query.get(id)
#     return data.to_dict()
