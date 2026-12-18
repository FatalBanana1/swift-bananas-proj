from flask import Flask, Blueprint, request, redirect
from flask_login import login_required, current_user
from sqlalchemy import or_, and_, select, desc
from app.models import db, Notification, Membership, Workspace

# from app.forms import NotificationForm


#  url_prefix="/api/not
notification_routes = Blueprint("notifications", __name__)

# /api/notifications

# GET ALL by user
@notification_routes.route("")
@login_required
def get_all_notifications():
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 20, type=int)
    data = (
        Notification.query.filter(Notification.user_id == current_user.id)
        .order_by(desc(Notification.created_at))
        .paginate(page=page, per_page=per_page)
    )
    unread = Notification.query.filter(
        and_(Notification.user_id == current_user.id, Notification.read == False)
    ).count()
    total = Notification.query.filter(Notification.user_id == current_user.id).count()

    return {
        "nots": [el.to_dict() for el in data.items],
        "page": page,
        "total": total,
        "unread": unread,
    }, 200


# GET UNREAD
@notification_routes.route("/unread")
@login_required
def get_UNREAD_notifications():
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 20, type=int)
    data = (
        Notification.query.filter(
            and_(Notification.user_id == current_user.id, Notification.read == False)
        )
        .order_by(desc(Notification.created_at))
        .paginate(page=page, per_page=per_page)
    )
    unread = Notification.query.filter(
        and_(Notification.user_id == current_user.id, Notification.read == False)
    ).count()
    total = Notification.query.filter(Notification.user_id == current_user.id).count()

    return {
        "nots": [el.to_dict() for el in data.items],
        "page": page,
        "total": total,
        "unread": unread,
    }, 200


# GET COUNT
@notification_routes.route("/unread/count")
@login_required
def get_UNREAD_notif_COUNT():
    unread = Notification.query.filter(
        and_(Notification.user_id == current_user.id, Notification.read == False)
    ).count()
    return {
        "unread": unread,
    }, 200


# Edit read
@notification_routes.route("/<int:id>", methods=["PUT"])
@login_required
def edit_unread_notif(id):
    notif = Notification.query.filter_by(id=id, user_id=current_user.id).first_or_404()
    if notif:
        notif.read = True
        db.session.commit()
        unread = Notification.query.filter(
            and_(Notification.user_id == current_user.id, Notification.read == False)
        ).count()
        return {
            "not": notif.to_dict(),
            "unread": unread,
        }, 200


# delete
@notification_routes.route("/<int:id>", methods=["DELETE"])
@login_required
def delete_notif(id):
    notif = Notification.query.filter_by(id=id, user_id=current_user.id).first_or_404()
    if notif:
        db.session.delete(notif)
        db.session.commit()
        return {"not": {"id": id}}, 200
