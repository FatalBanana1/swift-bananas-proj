from .db import db, environment, SCHEMA, add_prefix_for_prod
from flask_login import login_required, current_user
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
    tasks = db.relationship("Task", back_populates="project_task")
    project_comments = db.relationship("Comment", back_populates="comment_project")

    def to_dict(self):
        percentage = 100
        if self.complete == False:
            incomplete = 0
            complete = 0
            percentage = 0
            if len(self.tasks) > 0:
                for sub in self.tasks:
                    if sub.complete == True:
                        complete += 1
                    else:
                        incomplete += 1
                sum = incomplete + complete
                if sum > 0:
                    percentage = int((complete / sum) * 100)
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
            "completion": percentage,
            "complete": self.complete,
        }

    def to_dict_project(self):
        access = ""
        new = []
        for el in self.workspace_project.team:
            if int(el.user_id) == int(current_user.id):
                access = el.to_dict2()
            new.append(el.to_dict2())
        return {
            "id": self.id,
            "title": self.title,
            "about": self.about,
            "template": self.template,
            "workspace": self.workspace_project.to_dict_project(),
            "team": new,
            "access": access,
            "tasks": [el.to_dict() for el in self.tasks],
            "creator": self.project_creator.to_dict(),
            "comments_count": len(self.project_comments),
            "icon": self.icon,
            "status": self.status,
            "pinned": self.pinned,
            "public": self.public,
            "complete": self.complete,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }
