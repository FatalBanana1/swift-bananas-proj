from flask import Blueprint, request
from flask_login import current_user, login_required

from app.models import db, Like, Comment
from .access import record, require, comment_access

likes_routes = Blueprint("likes", __name__)


@likes_routes.get("/")
@likes_routes.get("/user")
@login_required
def my_likes():
    likes = Like.query.filter_by(creator_id=current_user.id)
    return {"likes": [like.to_dict() for like in likes]}


@likes_routes.post("/")
@login_required
def create_like():
    data = request.get_json()
    comment = record(Comment, data.get("comment_id"))
    comment_access(comment)
    require(comment.workspace_id or comment.project_id)
    like = Like.query.filter_by(creator_id=current_user.id, comment_id=comment.id).first()
    if not like:
        db.session.add(Like(creator_id=current_user.id, comment_id=comment.id, award=data.get("award")))
        db.session.commit()
    return {"comment": comment.to_dict()}, 201


@likes_routes.delete("/<int:id>")
@login_required
def delete_like(id):
    like = record(Like, id)
    require(like.creator_id == current_user.id)
    comment = like.comment
    comment_access(comment)
    db.session.delete(like)
    db.session.commit()
    return {"comment": comment.to_dict()}
