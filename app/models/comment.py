from .db import db, environment, SCHEMA, add_prefix_for_prod
from datetime import datetime


class Comment(db.Model):
    __tablename__ = "comments_table"

    if environment == "production":
        __table_args__ = {"schema": SCHEMA}

    id = db.Column(db.Integer, primary_key=True)
    workspace_id = db.Column(
        db.Integer,
        db.ForeignKey(add_prefix_for_prod("workspaces_table.id")),
        nullable=True,
    )
    project_id = db.Column(
        db.Integer,
        db.ForeignKey(add_prefix_for_prod("projects_table.id")),
        nullable=True,
    )
    message = db.Column(db.Text, nullable=False)
    image = db.Column(db.Text, nullable=True)
    pinned = db.Column(db.Boolean, nullable=True, default=False)
    public = db.Column(db.Boolean, nullable=False, default=True)
    creator_id = db.Column(
        db.Integer, db.ForeignKey(add_prefix_for_prod("users_table.id")), nullable=False
    )
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    comment_workspace = db.relationship(
        "Workspace", back_populates="workspace_comments"
    )
    comment_project = db.relationship("Project", back_populates="project_comments")
    comment_creator = db.relationship("User", back_populates="comment_users")
    likes = db.relationship(
        "Like", back_populates="comment", cascade="all, delete-orphan"
    )

    def to_dict(self):
        return {
            "id": self.id,
            "workspace_id": self.workspace_id,
            "project_id": self.project_id,
            "message": self.message,
            "pinned": self.pinned,
            "public": self.public,
            "image": self.image,
            "likes": [el.to_dict() for el in self.likes],
            "creator": self.comment_creator.to_dict2(),
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }

    def to_dict_note(self):
        return {
            "id": self.id,
            "message": self.message,
            "pinned": self.pinned,
            "public": self.public,
            "image": self.image,
            "creator_id": self.creator_id,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }

    def to_dict_delete(self):
        return {
            "id": self.id,
        }
