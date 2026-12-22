# Swift by Wasiq Rashid

Swift is a project and task manager built with **Python and Flask** on the server and **JavaScript, React, and Redux** in the browser. Teams can create workspaces, organize projects, assign tasks and subtasks, comment, and search for workspaces.

[![Swift Home with assigned tasks, recent workspaces and a quick note editor](docs/images/home.jpg)](docs/images/home.jpg)

[Watch the task panel walkthrough (8-second GIF)](docs/images/task-panel.gif) · [Windows setup](#run-locally-on-windows) · [macOS and Linux setup](#manual-setup-on-macos-or-linux)

## Product tour

The screenshots follow a fictional design team at **Studio North**. Select any image to open it at full size.

| Splash page | Workspace search |
| :---: | :---: |
| [![Swift welcome screen with sign-up and demo options](docs/images/splash.jpg)](docs/images/splash.jpg) | [![Searching for North finds Northside Press and Studio North](docs/images/search.jpg)](docs/images/search.jpg) |
| **Explore workspaces** | **Workspaces** |
| [![Nine public workspaces with their members and access levels](docs/images/explore-workspaces.jpg)](docs/images/explore-workspaces.jpg) | [![Studio North with six project cards and individual progress bars](docs/images/workspaces.jpg)](docs/images/workspaces.jpg) |

### Projects

**Website launch** has five tasks and three subtasks. Two homepage subtasks are done, so the project is **25% complete** even though the parent task is still open.

[![Website launch showing two of eight items complete and the homepage subtasks expanded](docs/images/projects.jpg)](docs/images/projects.jpg)

Open a task or subtask to edit it alongside the list. The highlighted row shows which item you're editing.

| Tasks | Subtasks |
| :---: | :---: |
| [![Prepare the homepage open in the task panel beside the project list](docs/images/tasks.jpg)](docs/images/tasks.jpg) | [![Review the mobile layout open in the subtask panel with a link to its parent task](docs/images/subtasks.jpg)](docs/images/subtasks.jpg) |

## Using Swift

- **Home** shows assigned tasks, recently created tasks, recently joined workspaces and a quick note editor. Press **Ctrl+K** to search for a workspace or **Ctrl+Enter** to save a note.
- **My workspaces**, **Explore** and **Favorites** have grid and list views. Use the star on a workspace to add it to Favorites. Owners review join requests under **Members**.
- **Projects** have tabs for tasks, comments and members. Use **Edit project** or **Edit workspace** to change a description when your role allows it.
- **Tasks** open in an editor on the right. Click another row or use the arrows to switch tasks. Subtasks start expanded. Use the chevron to collapse a group and **Esc** to close the editor. Search assignees by name or username. Due dates are optional on tasks and subtasks. Choose **Clear** to remove a deadline, then save your changes. Undated items sort last when sorting by due date.
- **Progress** counts each visible task and subtask once, even when a group is collapsed or filtered. Checking three of four subtasks fills the parent’s bar to 75%. If that parent is still unchecked and there are no other tasks, the project is 60% complete. A manually closed project with no tasks displays 100%.
- **My notes** holds private notes. Workspace discussions and project comments are shared with members who can access them. **Inbox** separates unread notifications from the full history.

## Run locally on Windows

Use Python 3.14 and Node.js 22.12 or newer with npm. In PowerShell, run this command from the repository root.

```powershell
.\start.cmd
```

The first launch installs missing dependencies in `.venv` and `react-app/node_modules`. The launcher builds the UI, migrates `instance/swift.db`, loads demo data if there are no users, and serves the app on one port. It always uses local SQLite, even if a deployment URL is configured.

1. Open [Swift](http://127.0.0.1:5000/).
2. Choose **Log in** and then **Owner** under the demo accounts. The account’s role varies by workspace.
3. Search for **The Avengers** to open the sample project **Finding the Stones**.

Keep the terminal open while using Swift. After changing Python files, press **Ctrl+C** to stop the server and run `.\start.cmd` again. Restarting keeps your local records. Without a configured `SECRET_KEY`, you will sign in again after restarting.

Run `.\install.cmd` after a dependency change. See the [frontend guide](react-app/README.md) for live UI updates.

## AI subtask suggestions

Open a task and choose **Suggest subtasks with AI**. Flask sends the project title and the task's title, description and visible subtask titles to the Claude API, checks the reply, and shows up to five ideas. Nothing is saved until you add one.

This needs an Anthropic API key, and requests are billed to that account. Add it to a `.env` file in the repository root, which Git ignores, then restart Swift. Everything else works without it.

```
ANTHROPIC_API_KEY=your-key
```

## Manual setup on macOS or Linux

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
npm --prefix react-app ci --include=dev
npm --prefix react-app run build
python -m flask db upgrade
python -m flask seed all
python -m flask run
```

No cloud credentials are required for local development. S3 avatar uploads require `S3_BUCKET` and AWS credentials. The dashboard uses a local fallback when the external quote service is unavailable. Some original avatars and icons are hosted externally.

## Test the app

Build the frontend first. The tests run against a temporary SQLite database. They cover migrations, repeat seeding, account access, membership approval, private notes, workspace and project changes, task assignment, subtask progress, comments and likes.

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

## Preparing for Render

Flask checks workspace membership and roles on the server. Before a public release, test the PostgreSQL migrations and access controls in staging, review session and CSRF settings, and decide whether to keep the shared demo accounts. Use disposable data for public demos.

- Use a Python web service with Node.js available at build time. Set `FLASK_ENV=production`, a random persistent `SECRET_KEY`, and a PostgreSQL `DATABASE_URL`. The default schema is `swift`. Set `SCHEMA` to match an existing database if needed.
- Build with `pip install -r requirements.txt && npm --prefix react-app ci --include=dev && npm --prefix react-app run build`.
- Run `python -m flask db upgrade` once per release before starting the new version. Use `python -m flask seed all` only for a fresh demo database.
- Start with `gunicorn --bind 0.0.0.0:$PORT app:app`. The health endpoint is `/api/health`.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | [JavaScript](https://www.javascript.com/), [React](https://react.dev/), [React Router](https://reactrouter.com/), [Redux](https://redux.js.org/), [HTML](https://www.w3.org/html/), [CSS](https://www.w3.org/Style/CSS/Overview.en.html) |
| Backend | [Python](https://www.python.org/), [Flask](https://flask.palletsprojects.com/en/stable/), SQLAlchemy, Flask-Migrate and Alembic |
| Database | [SQLite](https://www.sqlite.org/index.html) locally and [PostgreSQL](https://www.postgresql.org/) on Render |
| Build tools | Node.js, npm and Vite |

## Database Schema Design

![Swift database schema for users, workspaces, projects, tasks and subtasks](./swift-schema-re.png)
