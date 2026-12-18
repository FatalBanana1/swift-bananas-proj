from .db import db, environment, SCHEMA, add_prefix_for_prod
from datetime import datetime


class Membership(db.Model):
    __tablename__ = "memberships_table"

    if environment == "production":
        __table_args__ = {"schema": SCHEMA}

    id = db.Column(db.Integer, primary_key=True)
    workspace_id = db.Column(
        db.Integer,
        db.ForeignKey(add_prefix_for_prod("workspaces_table.id")),
        nullable=False,
    )
    user_id = db.Column(
        db.Integer, db.ForeignKey(add_prefix_for_prod("users_table.id")), nullable=False
    )
    access = db.Column(
        db.String,
        default="View",
        nullable=False,
    )
    favorite = db.Column(db.Boolean, nullable=False, default=False)
    approval = db.Column(db.Boolean, nullable=False, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    user_member = db.relationship("User", back_populates="memberships")
    workspace_members = db.relationship("Workspace", back_populates="team")

    def to_dict(self):
        return {
            "id": self.id,
            "workspace_id": self.workspace_id,
            "user_id": self.user_id,
            "access": self.access,
            "approval": self.approval,
            "favorite": self.favorite,
            "created_at": self.created_at,
            "workspaces": self.workspace_members.to_dict(),
        }

    def to_dict_workspace(self):
        return {
            "id": self.id,
            "workspace_id": self.workspace_id,
            "user_id": self.user_id,
            "favorite": self.favorite,
            "access": self.access,
            "approval": self.approval,
            "workspaces": self.workspace_members.to_dict_user_workspaces(),
        }

    def to_dict2(self):
        return {
            "id": self.id,
            "workspace_id": self.workspace_id,
            "user": self.user_member.to_dict2(),
            "access": self.access,
            "favorite": self.favorite,
            "approval": self.approval,
            "created_at": self.created_at,
        }

    def to_dict3(self):
        return {
            "id": self.id,
            "workspace_id": self.workspace_id,
            "user": self.user_member.to_dict2(),
            "access": self.access,
            "favorite": self.favorite,
            "approval": self.approval,
            "created_at": self.created_at,
        }

    def to_dict_curr(self):
        return {
            "id": self.id,
            "user": self.user_member.to_dict_creator(),
        }

    def to_dict_priority(self):
        return {
            "id": self.id,
            "workspace_id": self.workspace_id,
            "access": self.access,
            "approval": self.approval,
            "favorite": self.favorite,
            "workspace": self.workspace_members.to_dict_project(),
        }
