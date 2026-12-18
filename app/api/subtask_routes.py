from flask import Blueprint
from flask_login import login_required

from app.models import Subtask
from .task_routes import create_item, modify_item

subtask_routes = Blueprint("subtasks", __name__)


@subtask_routes.post("/")
@login_required
def create_subtask():
    return create_item(Subtask)


@subtask_routes.route("/<int:id>", methods=["PUT", "DELETE"])
@login_required
def modify_subtask(id):
    return modify_item(Subtask, id)
