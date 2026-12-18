from flask_login import current_user
from .db import db, environment, SCHEMA, add_prefix_for_prod
from datetime import datetime


class Task(db.Model):
    __tablename__ = "tasks_table"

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
    section = db.Column(db.String, nullable=True, default="Main")
    position = db.Column(db.Integer, nullable=False)
    project_id = db.Column(
        db.Integer,
        db.ForeignKey(add_prefix_for_prod("projects_table.id")),
        nullable=False,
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

    # 1
    project_task = db.relationship("Project", back_populates="tasks")
    # many
    # task_user = db.relationship("User", backref="task_creators", foreign_keys="Task.creator_id")
    # task_assignee = db.relationship("User", backref="task_assignees", foreign_keys="Task.assignee_id")

    # assignee = db.relationship('User', foreign_keys=[assignee_id], backref='assigned_tasks')
    # creator = db.relationship('User', foreign_keys=[creator_id], backref='created_tasks')
    assignee = db.relationship(
        "User", foreign_keys=[assignee_id], back_populates="assigned_tasks"
    )
    creator = db.relationship(
        "User", foreign_keys=[creator_id], back_populates="created_tasks"
    )
    subtasks = db.relationship(
        "Subtask", back_populates="task", cascade="all, delete-orphan"
    )

    def visible_subtasks(self):
        return [sub for sub in self.subtasks if sub.public or sub.creator_id == current_user.id]

    def to_dict(self):
        children = self.visible_subtasks()
        done = sum(bool(child.complete) for child in children)
        percentage = done * 100 // len(children) if children else (100 if self.complete else 0)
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
            "avatar": self.avatar,
            "complete": self.complete,
            "completion": percentage,
            "priority": self.priority,
            "position": self.position,
            "project_id": self.project_id,
            "subtasks": [sub.to_dict() for sub in children],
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
            "project": self.project_task.to_dict_priority(),
            "created_at": self.created_at,
        }

    def to_dict_delete(self):
        return {
            "id": self.id,
        }
