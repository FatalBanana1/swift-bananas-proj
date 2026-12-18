from .db import db, environment, SCHEMA, add_prefix_for_prod
from datetime import datetime


class Subtask(db.Model):
    __tablename__ = "subtasks_table"

    if environment == "production":
        __table_args__ = {"schema": SCHEMA}

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String, nullable=False)
    about = db.Column(db.String, nullable=True)
    avatar = db.Column(
        db.Text,
        default="https://media.discordapp.net/attachments/1076703507916275808/1077097434716573727/icons8-seed-64.png",
        nullable=False,
    )
    status = db.Column(db.String, nullable=True, default="On Track")
    public = db.Column(db.Boolean, nullable=False, default=True)
    due = db.Column(db.DateTime, nullable=True)
    priority = db.Column(db.String, nullable=True, default="Low")
    complete = db.Column(db.Boolean, nullable=False, default=False)
    position = db.Column(db.Integer, nullable=False)
    task_id = db.Column(
        db.Integer, db.ForeignKey(add_prefix_for_prod("tasks_table.id")), nullable=False
    )
    creator_id = db.Column(
        db.Integer, db.ForeignKey(add_prefix_for_prod("users_table.id")), nullable=False
    )
    assignee_id = db.Column(
        db.Integer,
        db.ForeignKey(add_prefix_for_prod("users_table.id")),
        nullable=True,
    )
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    # subtask_creator = db.relationship("User", back_populates="subtask_users")
    # assignee = db.relationship('User', foreign_keys=[assignee_id])
    # creator = db.relationship('User', foreign_keys=[creator_id])

    assignee = db.relationship(
        "User", foreign_keys=[assignee_id], back_populates="assigned_subtasks"
    )
    creator = db.relationship(
        "User", foreign_keys=[creator_id], back_populates="created_subtasks"
    )
    task = db.relationship("Task", back_populates="subtasks")

    def to_dict(self):
        assignee = None
        if self.assignee:
            assignee = self.assignee.to_dict2()
        return {
            "id": self.id,
            "title": self.title,
            "about": self.about,
            "status": self.status,
            "public": self.public,
            "due": self.due,
            "complete": self.complete,
            "avatar": self.avatar,
            "position": self.position,
            "priority": self.priority,
            "task_id": self.task_id,
            "creator": self.creator.to_dict2(),
            "assignee": assignee,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }

    def to_dict_priority(self):
        return {
            "id": self.id,
            "title": self.title,
            "status": self.status,
            "due": self.due,
            "complete": self.complete,
            "task_id": self.task_id,
            "project": self.task.project_task.to_dict_priority(),
            "created_at": self.created_at,
        }
