from .db import db, environment, SCHEMA, add_prefix_for_prod
from flask_login import current_user
from datetime import datetime


class Project(db.Model):
    __tablename__ = "projects_table"

    if environment == "production":
        __table_args__ = {"schema": SCHEMA}

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String, nullable=False)
    about = db.Column(db.String, nullable=True)
    template = db.Column(db.String, nullable=False, default="default")
    workspace_id = db.Column(
        db.Integer,
        db.ForeignKey(add_prefix_for_prod("workspaces_table.id")),
        nullable=False,
    )
    creator_id = db.Column(
        db.Integer, db.ForeignKey(add_prefix_for_prod("users_table.id")), nullable=False
    )
    icon = db.Column(
        db.Text,
        default="https://media.discordapp.net/attachments/1076703507916275808/1077090466069217290/icons8-banana-100_1.png",
        nullable=False,
    )
    status = db.Column(db.String, nullable=True)
    pinned = db.Column(db.Boolean, nullable=True, default=False)
    public = db.Column(db.Boolean, nullable=False, default=True)
    complete = db.Column(db.Boolean, nullable=False, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    project_creator = db.relationship("User", back_populates="project_users")
    workspace_project = db.relationship("Workspace", back_populates="projects")
    tasks = db.relationship(
        "Task", back_populates="project_task", cascade="all, delete-orphan"
    )
    project_comments = db.relationship(
        "Comment", back_populates="comment_project", cascade="all, delete-orphan"
    )

    def visible_tasks(self):
        return [task for task in self.tasks if task.public or task.creator_id == current_user.id]

    def progress(self):
        """Count each visible checkbox once, including the parent task."""
        items = []
        for task in self.visible_tasks():
            items.append(task)
            items.extend(task.visible_subtasks())
        total = len(items)
        done = sum(bool(item.complete) for item in items)
        return {
            "completed_count": done,
            "item_count": total,
            "completion": done * 100 // total if total else (100 if self.complete else 0),
        }

    def to_dict(self):
        progress = self.progress()
        return {
            "id": self.id,
            "title": self.title,
            "about": self.about,
            "template": self.template,
            "workspace_id": self.workspace_id,
            "creator": self.project_creator.to_dict2(),
            "icon": self.icon,
            "status": self.status,
            "pinned": self.pinned,
            "public": self.public,
            **progress,
            "complete": self.complete,
        }

    def to_dict_project(self):
        access = None
        approval = None
        new = []
        for el in self.workspace_project.team:
            if int(el.user_id) == int(current_user.id):
                access = el.access
                approval = el.approval
            new.append(el.to_dict2())
        progress = self.progress()
        return {
            "id": self.id,
            "title": self.title,
            "about": self.about,
            "template": self.template,
            "workspace": self.workspace_project.to_dict_project(),
            "team": new,
            "access": access,
            "approval": approval,
            "tasks": [task.to_dict() for task in self.visible_tasks()],
            "creator": self.project_creator.to_dict2(),
            "comments_count": len(self.project_comments),
            "icon": self.icon,
            "status": self.status,
            "pinned": self.pinned,
            "public": self.public,
            "complete": self.complete,
            **progress,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }

    def to_dict_delete(self):
        return {
            "id": self.id,
        }

    def to_dict_priority(self):
        return {
            "id": self.id,
            "workspace_id": self.workspace_id,
            "title": self.title,
        }
