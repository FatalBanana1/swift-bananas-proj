from .db import db, environment, SCHEMA, add_prefix_for_prod
from datetime import datetime


class Like(db.Model):
    __tablename__ = "likes_table"

    if environment == "production":
        __table_args__ = {"schema": SCHEMA}

    id = db.Column(db.Integer, primary_key=True)
    award = db.Column(db.String, nullable=True)
    comment_id = db.Column(
        db.Integer,
        db.ForeignKey(add_prefix_for_prod("comments_table.id")),
        nullable=False,
    )
    creator_id = db.Column(
        db.Integer, db.ForeignKey(add_prefix_for_prod("users_table.id")), nullable=False
    )
    like_creator = db.relationship("User", back_populates="like_users")
    comment = db.relationship("Comment", back_populates="likes")

    def to_dict(self):
        return {
            "id": self.id,
            "comment_id": self.comment_id,
            "award": self.award,
            "creator": self.creator_id,
            "username": self.like_creator.username,
        }
