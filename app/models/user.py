from .db import db, environment, SCHEMA, add_prefix_for_prod
from werkzeug.security import generate_password_hash, check_password_hash
from sqlalchemy.dialects.postgresql import JSON
from flask_login import UserMixin
from datetime import datetime


class User(db.Model, UserMixin):
    __tablename__ = "users_table"

    if environment == "production":
        __table_args__ = {"schema": SCHEMA}

    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(30), nullable=False)
    last_name = db.Column(db.String(30), nullable=False)
    username = db.Column(db.String(30), nullable=False, unique=True)
    email = db.Column(db.String, nullable=False, unique=True)
    hashed_password = db.Column(db.String(255), nullable=False)
    avatar = db.Column(
        db.Text,
        nullable=False,
        default="https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/avatars/48/48adc9deb1aa59d73f5f0c2e8f795633ed7d1565_full.jpg",
    )
    about = db.Column(db.String, nullable=True)
    status = db.Column(db.String(100), nullable=True)
    workspace_not = db.Column(db.Boolean, nullable=False, default=True)
    project_not = db.Column(db.Boolean, nullable=False, default=True)
    task_not = db.Column(db.Boolean, nullable=False, default=True)
    subtask_not = db.Column(db.Boolean, nullable=False, default=True)
    like_not = db.Column(db.Boolean, nullable=False, default=True)
    # {"workspace":{id: 1,2,3}, "project": {id:1,2,3}, "task":{id...}, "subtask":{id...} }
    nots_disabled = db.Column(db.JSON)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )
    # creators
    workspace_users = db.relationship("Workspace", back_populates="workspace_creator")
    project_users = db.relationship("Project", back_populates="project_creator")
    memberships = db.relationship("Membership", back_populates="user_member")

    created_tasks = db.relationship(
        "Task", foreign_keys="Task.creator_id", back_populates="creator"
    )
    assigned_tasks = db.relationship(
        "Task", foreign_keys="Task.assignee_id", back_populates="assignee"
    )
    created_subtasks = db.relationship(
        "Subtask", foreign_keys="Subtask.creator_id", back_populates="creator"
    )
    assigned_subtasks = db.relationship(
        "Subtask", foreign_keys="Subtask.assignee_id", back_populates="assignee"
    )
    comment_users = db.relationship("Comment", back_populates="comment_creator")
    like_users = db.relationship("Like", back_populates="like_creator")
    nots_users = db.relationship("Notification", back_populates="nots_creator")

    # 1
    # task_users = db.relationship("Task", back_populates="task_creator")
    # subtask_users = db.relationship("Subtask", back_populates="subtask_creator")

    # created_tasks = db.relationship('Task', backref='creator', foreign_keys='Task.creator_id')

    # task_assignees = db.relationship(
    #     "Task", backref="assignee", foreign_keys="Task.assignee_id"
    # )
    # task_creators = db.relationship(
    #     "Task", backref="task_user", foreign_keys="Task.creator_id"
    #     # "Task", backref="task_user", foreign_keys="Task.creator_id"
    # )
    # assigned_subtasks = db.relationship(
    #     "Subtask", backref="assignee", foreign_keys="Subtask.assignee_id"
    # )
    # created_subtasks = db.relationship(
    #     "Subtask", backref="creator", foreign_keys="Subtask.creator_id"
    # )

    @property
    def password(self):
        return self.hashed_password

    @password.setter
    def password(self, password):
        self.hashed_password = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password, password)

    def to_dict(self):
        return {
            "id": self.id,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "username": self.username,
            "email": self.email,
            "avatar": self.avatar,
            "about": self.about,
            "status": self.status,
            "workspace_not": self.workspace_not,
            "project_not": self.project_not,
            "task_not": self.task_not,
            "subtask_not": self.subtask_not,
            "like_not": self.like_not,
            "nots_disabled": self.nots_disabled,
            "workspace_not": self.workspace_not,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }

    def to_dict2(self):
        return {
            "id": self.id,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "username": self.username,
            "avatar": self.avatar,
            "about": self.about,
            "status": self.status,
        }

    def to_dict_id(self):
        return {
            "id": self.id,
            "username": self.username,
        }
