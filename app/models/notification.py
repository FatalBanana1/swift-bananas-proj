from .db import db, environment, SCHEMA, add_prefix_for_prod
from datetime import datetime


class Notification(db.Model):
    __tablename__ = "notifications_table"

    if environment == "production":
        __table_args__ = {"schema": SCHEMA}

    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String, nullable=False)
    type_id = db.Column(db.Integer, nullable=False)
    workspace_id = db.Column(
        db.Integer,
        db.ForeignKey(add_prefix_for_prod("workspaces_table.id")),
        nullable=False,
    )
    message = db.Column(db.String, nullable=False)
    read = db.Column(db.Boolean, nullable=False, default=False)
    creator_id = db.Column(
        db.Integer, db.ForeignKey(add_prefix_for_prod("users_table.id")), nullable=False
    )
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    not_workspace = db.relationship("Workspace", back_populates="workspace_nots")
    nots_creator = db.relationship("User", back_populates="nots_users")


    def to_dict(self):
        return {
            "id": self.id,
            "type": self.type,
            "type_id": self.type_id,
            "workspace_id": self.workspace_id,
            "message": self.message,
            "read": self.read,
            "created_at": self.created_at,
        }
