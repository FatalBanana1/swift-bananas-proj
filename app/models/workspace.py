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
    team = db.relationship(
        "Membership", back_populates="workspace_members", cascade="all, delete-orphan"
    )
    projects = db.relationship(
        "Project", back_populates="workspace_project", cascade="all, delete-orphan"
    )
    workspace_comments = db.relationship(
        "Comment", back_populates="comment_workspace", cascade="all, delete-orphan"
    )
    # workspace_nots = db.relationship(
    #     "Notification", back_populates="not_workspace", cascade="all, delete-orphan"
    # )

    def to_dict(self):
        fav = False
        access = None
        approval = None
        team = []
        for el in self.team:
            if current_user.id == el.user_id:
                fav = el.favorite
                access = el.access
                approval = el.approval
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
            "projects": [
                el.to_dict() for el in self.projects
                if approval and (el.public or el.creator_id == current_user.id)
            ],
            "access": access,
            "approval": approval,
            "fav": fav,
            "team": team if approval else [],
        }

    def to_dict_curr(self):
        fav = False
        access = None
        approval = None
        team = []
        for el in self.team:
            if current_user.id == el.user_id:
                fav = el.favorite
                access = el.access
                approval = el.approval
            if len(team) < 5:
                team.append(el.to_dict_curr())
        return {
            "id": self.id,
            "category": self.category,
            "name": self.name,
            "about": self.about,
            "public": self.public,
            "creator": self.workspace_creator.to_dict_creator(),
            "created_at": self.created_at,
            "updated_at": self.updated_at,
            "team": team if approval else [],
            "team_count": len(self.team),
            "access": access,
            "approval": approval,
            "fav": fav,
        }

    def to_dict_search(self):
        fav = False
        access = None
        approval = None
        for el in self.team:
            if current_user.id == el.user_id:
                fav = el.favorite
                access = el.access
                approval = el.approval
        return {
            "id": self.id,
            "category": self.category,
            "name": self.name,
            "about": self.about,
            "public": self.public,
            "created_at": self.created_at,
            "access": access,
            "approval": approval,
            "fav": fav,
        }

    def to_dict_project(self):
        return {
            "id": self.id,
            "name": self.name,
        }

    def to_dict_delete(self):
        return {
            "id": self.id,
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
