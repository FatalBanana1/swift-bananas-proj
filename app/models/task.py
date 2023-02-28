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
    status = db.Column(db.String, nullable=True)
    public = db.Column(db.Boolean, nullable=False, default=True)
    due = db.Column(db.DateTime, nullable=False)
    priority = db.Column(db.String, nullable=True)
    complete = db.Column(db.Boolean, nullable=False, default=False)
    section = db.Column(db.String, nullable=True, default="main")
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
    project_task = db.relationship("Project", back_populates="tasks", lazy=True)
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
    subtasks = db.relationship("Subtask", back_populates="task")

    def to_dict(self):
        percentage = 100
        if self.complete == False:
            incomplete = 0
            complete = 0
            percentage = 0
            if len(self.subtasks) > 0:
                for sub in self.subtasks:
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
            "status": self.status,
            "public": self.public,
            "due": self.due,
            "avatar": self.avatar,
            "complete": self.complete,
            "completion": percentage,
            "priority": self.priority,
            "position": self.position,
            "project_id": self.project_id,
            "subtasks": [el.to_dict() for el in self.subtasks],
            "creator": self.creator.to_dict(),
            "assignee": self.assignee.to_dict(),
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }
