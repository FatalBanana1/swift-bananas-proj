from flask import Blueprint, jsonify, request
from flask_login import login_required, current_user
from app.models import User, db
from datetime import datetime
from app.aws_s3_upload import upload_file_to_s3, allowed_file, get_unique_filename

user_routes = Blueprint('users', __name__)


@user_routes.route('/')
@login_required
def users():
    """
    Query for all users and returns them in a list of user dictionaries
    """
    users = User.query.all()
    return {'users': [user.to_dict2() for user in users]}


@user_routes.route('/<int:id>')
@login_required
def user(id):
    """
    Query for a user by id and returns that user in a dictionary
    """
    user = db.session.get(User, id)
    if not user:
        return {"errors": ["User not found."]}, 404
    return user.to_dict() if id == current_user.id else user.to_dict2()


@user_routes.route("/images", methods=["POST"])
@login_required
def upload_avatar():
    res = request.files
    # images
    if "image" not in res:
        return {"errors": "image required"}, 400
    image = res["image"]
    if not allowed_file(image.filename):
        return {"errors": "file type not permitted"}, 400
    image.filename = get_unique_filename(image.filename)
    upload = upload_file_to_s3(image)

    if "url" not in upload:
        # if dict doesn't have url key = err when uploading > send back err msg
        return upload, 400
    current_user.avatar = upload["url"]
    db.session.commit()
    return current_user.to_dict()
