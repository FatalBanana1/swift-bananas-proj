from .db import db, environment, SCHEMA, add_prefix_for_prod
from flask_login import current_user
from datetime import datetime


class Workspace(db.Model):
    __tablename__ = "workspaces_table"

    if environment == "production":
        __table_args__ = {"schema": SCHEMA}

    id = db.Column(db.Integer, primary_key=True)
    category = db.Column(db.String, nullable=False, default="general")
    name = db.Column(db.String(150), nullable=False)
    about = db.Column(db.String, nullable=True)
    public = db.Column(db.Boolean, nullable=False, default=True)
    pinned = db.Column(db.Boolean, nullable=False, default=False)
    creator_id = db.Column(
        db.Integer, db.ForeignKey(add_prefix_for_prod("users_table.id")), nullable=False
    )
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    workspace_creator = db.relationship("User", back_populates="workspace_users")
    team = db.relationship("Membership", back_populates="workspace_members")
    projects = db.relationship("Project", back_populates="workspace_project")
    workspace_comments = db.relationship("Comment", back_populates="comment_workspace")
    workspace_nots = db.relationship("Notification", back_populates="not_workspace")

    def to_dict(self):
        fav = False
        access = "not a member"
        team = []
        for el in self.team:
            if current_user.id == el.user_id:
                fav = el.favorite
                access = el.access
            team.append(el.to_dict3())
        return {
            "id": self.id,
            "category": self.category,
            "name": self.name,
            "about": self.about,
            "public": self.public,
            "pinned": self.pinned,
            "creator": self.workspace_creator.to_dict2(),
            "created_at": self.created_at,
            "updated_at": self.updated_at,
            "comments_count": len(self.workspace_comments),
            "team": team,
            "access": access,
            "fav": fav,
            "projects": [el.to_dict() for el in self.projects],
        }

    def to_dict_search(self):
        fav = False
        access = "not a member"
        for el in self.team:
            if current_user.id == el.user_id:
                fav = el.favorite
                access = el.access

        return {
            "id": self.id,
            "category": self.category,
            "name": self.name,
            "public": self.public,
            "access": access,
            "fav": fav,
        }

    def to_dict_project(self):
        return {
            "id": self.id,
            "name": self.name,
        }


# categories:
# [
#     "Arts",
#     "Business",
#     "Community",
#     "Dancing",
#     "Education",
#     "Games",
#     "Health",
#     "Hobbies",
#     "Politics",
#     "Music",
#     "Family",
#     "Pets",
#     "Religion",
#     "Science",
#     "Social",
#     "Sports",
#     "Support",
#     "Technology",
#     "Travel",
#     "Writing",
# ]
