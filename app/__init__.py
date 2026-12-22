import os
from flask import Flask, request, redirect
import requests
from flask_migrate import Migrate
from flask_login import login_required
from flask_wtf.csrf import generate_csrf
from flask_login import LoginManager
from .models import db, User, Workspace
from .api import (
    user_routes,
    auth_routes,
    workspace_routes,
    project_routes,
    task_routes,
    subtask_routes,
    suggest_routes,
    notification_routes,
    comment_routes,
    likes_routes,
    membership_routes,
)
from .seeds import seed_commands
from .config import Config

app = Flask(__name__, static_folder="../react-app/build", static_url_path="/")

# Setup login manager
login = LoginManager(app)

@login.unauthorized_handler
def unauthorized():
    return {"errors": ["Sign in to continue."]}, 401


@app.errorhandler(400)
@app.errorhandler(403)
@app.errorhandler(409)
def request_error(error):
    messages = {
        400: "Check the fields and try again.",
        403: "You do not have permission to do that.",
        409: "This membership already exists.",
    }
    return {"errors": [messages[error.code]]}, error.code



@login.user_loader
def load_user(id):
    return db.session.get(User, int(id))


# Tell flask about our seed commands
app.cli.add_command(seed_commands)

app.config.from_object(Config)
app.register_blueprint(user_routes, url_prefix="/api/users")
app.register_blueprint(auth_routes, url_prefix="/api/auth")
app.register_blueprint(workspace_routes, url_prefix="/api/workspaces")
app.register_blueprint(project_routes, url_prefix="/api/projects")
app.register_blueprint(membership_routes, url_prefix="/api/memberships")
app.register_blueprint(task_routes, url_prefix="/api/tasks")
app.register_blueprint(subtask_routes, url_prefix="/api/subtasks")
app.register_blueprint(suggest_routes, url_prefix="/api/tasks")
app.register_blueprint(comment_routes, url_prefix="/api/comments")
app.register_blueprint(notification_routes, url_prefix="/api/nots")
app.register_blueprint(likes_routes, url_prefix="/api/likes")

db.init_app(app)
Migrate(app, db)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/search")
@login_required
def search():
    query = request.args.get("query", "").strip()
    data = Workspace.query.filter(Workspace.name.ilike(f"%{query}%")).limit(6).all()
    return {"workspaces": [item.to_dict_search() for item in data]}


@app.get("/api/zen")
def get_zen_quote():
    try:
        response = requests.get("https://zenquotes.io/api/random", timeout=3)
        response.raise_for_status()
        data = response.json()[0]
        return {"quote": data["q"], "author": data["a"]}
    except (requests.RequestException, ValueError, KeyError, IndexError, TypeError):
        return {"quote": "Start with one small task.", "author": "Swift"}


@app.before_request
def https_redirect():
    if os.environ.get("FLASK_ENV") == "production":
        if request.headers.get("X-Forwarded-Proto") == "http":
            url = request.url.replace("http://", "https://", 1)
            code = 301
            return redirect(url, code=code)

@app.after_request
def inject_csrf_token(response):
    if not request.path.startswith("/api/") or request.path == "/api/health":
        return response
    response.set_cookie(
        "csrf_token",
        generate_csrf(),
        secure=True if os.environ.get("FLASK_ENV") == "production" else False,
        samesite="Strict" if os.environ.get("FLASK_ENV") == "production" else None,
        httponly=True,
    )
    return response


@app.route("/api/docs")
def api_help():
    """
    Returns all API routes and their doc strings
    """
    acceptable_methods = ["GET", "POST", "PUT", "PATCH", "DELETE"]
    route_list = {
        rule.rule: [
            [method for method in rule.methods if method in acceptable_methods],
            app.view_functions[rule.endpoint].__doc__,
        ]
        for rule in app.url_map.iter_rules()
        if rule.endpoint != "static"
    }
    return route_list


@app.get("/")
def react_root():
    return app.send_static_file("index.html")


@app.errorhandler(404)
def not_found(error):
    # Let the browser router handle deep links without hiding missing API routes.
    if request.path.startswith(("/api/", "/assets/")) or "." in request.path.split("/")[-1]:
        return {"errors": ["Not found"]}, 404
    if request.method in ("GET", "HEAD") and os.path.isfile(
        os.path.join(app.static_folder, "index.html")
    ):
        return react_root()
    return {"errors": ["Build the frontend with npm run build in react-app."]}, 404
