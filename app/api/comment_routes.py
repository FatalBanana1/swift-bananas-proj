from flask import Blueprint, request
from flask_login import current_user, login_required
from app.models import db, Comment, Project
from app.forms import CommentForm
from .access import comment_access, project_role, record, require, role

comment_routes = Blueprint("comments", __name__)


@comment_routes.get("/<int:workspace_id>/<int:project_id>")
@login_required
def get_all_comments(workspace_id, project_id):
    if project_id:
        project_role(record(Project, project_id))
        query = Comment.query.filter_by(project_id=project_id)
    else:
        role(workspace_id)
        query = Comment.query.filter_by(workspace_id=workspace_id)
    return {"comments": [c.to_dict() for c in query.order_by(Comment.created_at)]}


@comment_routes.post("/")
@login_required
def create_comment():
    data = request.get_json()
    form = CommentForm()
    form.csrf_token.data = request.cookies.get("csrf_token")
    require(form.validate_on_submit() and form.message.data.strip(), 400)
    pid = data.get("project_id") or None
    wid = data.get("workspace_id") or None
    require(bool(pid) != bool(wid), 400)
    if pid:
        project_role(record(Project, pid))
    else:
        role(wid)
    comment = Comment(message=form.message.data.strip(), creator_id=current_user.id,
                      workspace_id=wid, project_id=pid, public=True)
    db.session.add(comment)
    db.session.commit()
    return {"comment": comment.to_dict()}, 201


@comment_routes.delete("/<int:id>")
@login_required
def delete_comment(id):
    comment = record(Comment, id)
    comment_access(comment, write=True)
    db.session.delete(comment)
    db.session.commit()
    return {"comment": {"id": id}}


@comment_routes.put("/<int:id>")
@login_required
def edit_comment(id):
    comment = record(Comment, id)
    comment_access(comment, write=True)
    require(comment.creator_id == current_user.id)
    message = request.get_json().get("message")
    require(isinstance(message, str) and message.strip(), 400)
    if comment.workspace_id or comment.project_id:
        require(len(message) <= 1000, 400)
    comment.message = message.strip()
    db.session.commit()
    return {"comment": comment.to_dict()}, 201


@comment_routes.get("/user")
@login_required
def user_notes():
    notes = Comment.query.filter_by(creator_id=current_user.id, workspace_id=None,
                                    project_id=None).order_by(Comment.updated_at.desc())
    return {"comments": [note.to_dict_note() for note in notes]}


@comment_routes.post("/user")
@login_required
def create_note():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "")
    require(isinstance(message, str), 400)
    comment = Comment(message=message.strip(), creator_id=current_user.id, public=False)
    db.session.add(comment)
    db.session.commit()
    return {"comment": comment.to_dict_note()}, 201
