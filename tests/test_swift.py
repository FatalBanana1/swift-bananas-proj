"""Run with python -m unittest discover -s tests after building react-app."""
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch


class SwiftTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        directory = tempfile.TemporaryDirectory()
        cls.addClassCleanup(directory.cleanup)
        path = Path(directory.name) / "test.db"
        with patch.dict(os.environ, {
            "DATABASE_URL": f"sqlite:///{path.as_posix()}",
            "FLASK_ENV": "development",
            "SECRET_KEY": "test-session-only",
        }):
            from app import app, db

        cls.app = app
        app.testing = True
        with app.app_context():
            if Path(db.engine.url.database) != path:
                raise RuntimeError("Tests require a separate SQLite database.")
            cls.addClassCleanup(db.engine.dispose)
        runner = app.test_cli_runner()
        for command in (["db", "upgrade"], ["seed", "all"], ["seed", "all"]):
            result = runner.invoke(args=command)
            if result.exit_code:
                raise AssertionError(result.output) from result.exception
        if "Skipping demo data" not in result.output:
            raise AssertionError("Repeated seeding must preserve existing data")

    def setUp(self):
        self.client = self.app.test_client()
        self.client.get("/api/auth/")

    def login(self):
        response = self.client.post("/api/auth/login", json={
            "email": "hammertime@gmail.com", "password": "password22",
        })
        self.assertEqual(response.status_code, 200, response.json)
        self.assertEqual(response.json["id"], 82)

    def test_built_app(self):
        for path in ("/", "/home", "/workspaces/40/1"):
            with self.client.get(path) as response:
                self.assertEqual(response.status_code, 200)
                self.assertIn(b"/assets/", response.data)
        missing = self.client.get("/api/unknown")
        self.assertEqual(missing.status_code, 404)
        self.assertTrue(missing.is_json)

    def test_demo_dashboard(self):
        self.login()
        for path in ("workspaces", "workspaces/user", "workspaces/40", "projects/1",
                     "tasks/mytasks", "tasks/priority", "tasks/workspaces",
                     "nots/unread", "comments/user", "search?query=Swift"):
            with self.subTest(path=path):
                response = self.client.get("/api/" + path)
                self.assertEqual(response.status_code, 200)
                self.assertTrue(response.is_json)
        self.client.get("/api/auth/logout")
        self.assertIn("errors", self.client.get("/api/auth/").json)

    def test_workspace_workflow(self):
        self.login()

        def create(resource, **data):
            response = self.client.post(f"/api/{resource}/", json=data)
            self.assertEqual(response.status_code, 201, response.json)
            return response.json

        workspace = create("workspaces", name="Test workspace", title="First project",
                           public_workspace=True, public_project=True, category="General")["workspace"]
        wid = workspace["id"]
        pid = create("projects", title="Second project", workspace_id=wid, public=True)["project"]["id"]
        task = create("tasks", title="Test task", project_id=pid, public=True, due="")["project"]["tasks"][0]
        result = create("subtasks", title="Step", task_id=task["id"], project_id=pid,
                        public=True, due="2035-04-10T12:00")
        self.assertEqual(result["project"]["tasks"][0]["subtasks"][0]["title"], "Step")
        comment = create("comments", message="Hello", access="Owner", project_id=pid, public=True)
        self.assertEqual(comment["comment"]["message"], "Hello")
        task.update(title="Edited", access="Owner")
        updated = self.client.put(f"/api/tasks/{task['id']}", json=task)
        self.assertEqual(updated.json["project"]["tasks"][0]["title"], "Edited")
        deleted = self.client.delete(f"/api/tasks/{task['id']}")
        self.assertEqual(deleted.json["project"]["tasks"], [])
        self.assertEqual(self.client.delete(f"/api/workspaces/{wid}", json={"access": "Owner"}).status_code, 200)
        self.assertEqual(self.client.get(f"/api/workspaces/{wid}").status_code, 404)

    def test_private_notes_and_permissions(self):
        self.login()
        note = self.client.post("/api/comments/user", json={"message": "First line\nSecond line"})
        self.assertEqual(note.status_code, 201)
        item = note.json["comment"]
        self.assertEqual(item["message"], "First line\nSecond line")
        note_url = f"/api/comments/{item['id']}"
        self.assertEqual(self.client.put(note_url, json={"message": "Revised"}).status_code, 201)
        self.assertEqual(self.client.get("/api/comments/user").json["comments"][0]["message"], "Revised")

        self.client.get("/api/auth/logout")
        signed_in = self.client.post("/api/auth/login", json={
            "email": "theoneandonly@gmail.com", "password": "password4",
        })
        self.assertEqual(signed_in.json["id"], 93)
        self.assertEqual(self.client.get("/api/comments/user").json["comments"], [])
        for method, path, payload in (
            ("PUT", note_url, {"message": "Wrong user"}),
            ("DELETE", note_url, {}),
            ("DELETE", "/api/workspaces/1", {}),
            ("GET", "/api/projects/1", {}),
            ("DELETE", "/api/tasks/1", {}),
            ("POST", "/api/projects/", {"workspace_id": 1, "title": "Read only", "public": True}),
        ):
            with self.subTest(method=method, path=path):
                response = self.client.open(path, method=method, json={"access": "Owner", **payload})
                self.assertEqual(response.status_code, 403, response.data)
        self.client.get("/api/auth/logout")
        self.login()
        self.assertEqual(self.client.delete(note_url).status_code, 200)

    def test_task_summary_edit_and_discussion(self):
        self.login()
        for path in ("priority", "mytasks"):
            items = self.client.get("/api/tasks/" + path).json["tasks"]
            self.assertTrue(items)
            self.assertLessEqual(len(items), 6)
            for item in items:
                self.assertTrue(item["project"]["title"])
                self.assertIn("status", item)
        project = self.client.get("/api/projects/1").json["projects"][0]
        self.assertEqual(project["access"], "Edit")
        task = project["tasks"][0]
        result = self.client.put("/api/tasks/1", json={**task, "complete": True, "assignee": {"id": None}})
        updated = result.json["project"]["tasks"][0]
        self.assertTrue(updated["complete"])
        self.assertIsNone(updated["assignee"])
        self.assertEqual(updated["due"], task["due"])
        self.client.put("/api/tasks/1", json=task)
        comment = self.client.post("/api/comments/", json={"message": "Test", "project_id": 1}).json["comment"]
        liked = self.client.post("/api/likes/", json={"comment_id": comment["id"]}).json["comment"]
        like = liked["likes"][0]
        self.assertEqual(self.client.delete(f"/api/likes/{like['id']}").json["comment"]["likes"], [])
        self.assertEqual(self.client.delete(f"/api/comments/{comment['id']}").status_code, 200)

    def test_join_request_and_approval(self):
        self.login()
        workspace = self.client.post("/api/workspaces/", json={
            "name": "Review", "title": "Private plan", "category": "General",
            "public_workspace": True, "public_project": False,
        }).json["workspace"]
        wid = workspace["id"]
        owner = workspace["team"][0]
        self.assertEqual(self.client.delete(f"/api/memberships/{owner['id']}").status_code, 403)
        other = self.app.test_client()
        other.get("/api/auth/")
        signed = other.post("/api/auth/signup", json={
            "firstName": "Test", "lastName": "User", "email": "test@example.test",
            "username": "qa.user", "password": "localhost-test",
        })
        self.assertEqual(signed.status_code, 200, signed.data)
        join = other.post("/api/memberships/", json={
            "workspace_id": wid, "user_id": signed.json["id"], "access": "Owner", "approval": True,
        }).json["workspace"]
        self.assertFalse(join["approval"])
        self.assertEqual(join["projects"], [])
        url = f"/api/workspaces/{wid}"
        member = self.client.get(url).json["workspace"]["team"][-1]
        path = f"/api/memberships/{member['id']}"
        self.assertEqual(other.put(path, json={"access": "Owner", "approval": True}).status_code, 403)
        self.assertEqual(self.client.put(path, json={"access": "Edit"}).status_code, 200)
        self.assertEqual(other.get(url).json["workspace"]["access"], "Edit")
        self.assertEqual(other.get(url).json["workspace"]["projects"], [])
        self.assertEqual(other.put(path, json={"favorite": True}).status_code, 200)
        comment = other.post("/api/comments/", json={
            "workspace_id": wid, "message": "Team update",
        }).json["comment"]
        comment_url = f"/api/comments/{comment['id']}"
        self.assertEqual(self.client.put(comment_url, json={"message": "Edited by owner"}).status_code, 403)
        self.assertEqual(self.client.delete(comment_url).status_code, 200)

        shared = self.client.post("/api/projects/", json={
            "workspace_id": wid, "title": "Team plan", "public": True,
        }).json["project"]
        self.assertNotIn("email", shared["creator"])
        task = self.client.post("/api/tasks/", json={
            "project_id": shared["id"], "title": "Shared", "public": True,
        }).json["project"]["tasks"][0]
        self.client.post("/api/subtasks/", json={
            "task_id": task["id"], "title": "Private", "public": False,
        })
        public_view = other.get(f"/api/projects/{shared['id']}").json["projects"][0]
        self.assertEqual(public_view["tasks"][0]["subtasks"], [])
        self.assertEqual(public_view["item_count"], 1)
        self.assertEqual(self.client.get(f"/api/projects/{shared['id']}").json["projects"][0]["item_count"], 2)
        self.assertEqual(other.delete(path).status_code, 200)
        self.assertEqual(self.client.delete(url).status_code, 200)

    def test_checkbox_progress_on_workspace_and_project(self):
        self.login()
        workspace = self.client.post("/api/workspaces/", json={
            "name": "Progress test", "title": "Plan", "category": "General",
            "public_workspace": True, "public_project": True,
        }).json["workspace"]
        wid = workspace["id"]
        pid = workspace["projects"][0]["id"]
        workspace_url = f"/api/workspaces/{wid}"
        project_url = f"/api/projects/{pid}"
        self.addCleanup(self.client.delete, workspace_url)

        def check(done, total, percent):
            card = self.client.get(workspace_url).json["workspace"]["projects"][0]
            page = self.client.get(project_url).json["projects"][0]
            for item in (card, page):
                self.assertEqual(item["item_count"], total)
                self.assertEqual(item["completed_count"], done)
                self.assertEqual(item["completion"], percent)
            return page

        check(0, 0, 0)
        task = self.client.post("/api/tasks/", json={
            "project_id": pid, "title": "Parent", "public": True,
            "about": "Brief", "priority": "High", "status": "At Risk", "assignee": {"id": 82},
        }).json["project"]["tasks"][0]
        self.assertEqual(task["about"], "Brief")
        self.assertEqual(task["priority"], "High")
        self.assertEqual(task["status"], "At Risk")
        self.assertEqual(task["assignee"]["id"], 82)
        for i in range(4):
            self.client.post("/api/subtasks/", json={
                "title": f"Child {i}", "task_id": task["id"], "public": True,
            })
        children = check(0, 5, 0)["tasks"][0]["subtasks"]

        def mark(kind, item, done):
            result = self.client.put(f"/api/{kind}/{item['id']}", json={**item, "complete": done})
            self.assertEqual(result.status_code, 201, result.data)

        for child in children[:3]:
            mark("subtasks", child, True)
        parent = check(3, 5, 60)["tasks"][0]
        self.assertEqual(parent["completion"], 75)
        self.assertFalse(parent["complete"])
        mark("tasks", parent, True)
        self.assertEqual(check(4, 5, 80)["tasks"][0]["completion"], 75)
        mark("subtasks", children[3], True)
        check(5, 5, 100)
        # Reopening a subtask reopens its finished parent.
        mark("subtasks", children[0], False)
        reopened = check(3, 5, 60)["tasks"][0]
        self.assertFalse(reopened["complete"])
        # Confirming the parent finishes every subtask with it.
        mark("tasks", {**reopened, "complete_subtasks": True}, True)
        finished = check(5, 5, 100)["tasks"][0]
        self.assertTrue(finished["complete"])
        self.assertTrue(all(child["complete"] for child in finished["subtasks"]))
        # Reopening the parent leaves its subtasks done.
        mark("tasks", finished, False)
        check(4, 5, 80)

    def test_subtask_suggestions(self):
        import anthropic
        import httpx2
        from app.api import suggest

        self.login()
        workspace = self.client.post("/api/workspaces/", json={
            "name": "Ideas", "title": "Launch", "category": "General",
            "public_workspace": True, "public_project": True,
        }).json["workspace"]
        self.addCleanup(self.client.delete, f"/api/workspaces/{workspace['id']}")
        pid = workspace["projects"][0]["id"]
        task = self.client.post("/api/tasks/", json={
            "project_id": pid, "title": "Launch site", "public": True,
        }).json["project"]["tasks"][0]
        self.client.post("/api/subtasks/", json={
            "task_id": task["id"], "title": "Buy domain", "public": True,
        })
        url = f"/api/tasks/{task['id']}/suggestions"

        def reply(status=200, titles=(), stop="end_turn", text=None):
            """Answer the real SDK with a canned HTTP response."""
            sent = []

            def handle(request):
                sent.append(json.loads(request.content))
                if status != 200:
                    return httpx2.Response(status, json={
                        "type": "error", "error": {"type": "api_error", "message": "no"}})
                body = json.dumps({"titles": list(titles)}) if text is None else text
                return httpx2.Response(200, json={
                    "id": "msg_test", "type": "message", "role": "assistant",
                    "model": suggest.MODEL, "stop_reason": stop, "stop_sequence": None,
                    "content": [{"type": "text", "text": body}],
                    "usage": {"input_tokens": 1, "output_tokens": 1}})

            client = anthropic.Anthropic(
                api_key="test", max_retries=0,
                http_client=anthropic.DefaultHttpxClient(transport=httpx2.MockTransport(handle)))
            with patch.object(suggest.anthropic, "Anthropic", return_value=client):
                return self.client.post(url, json={}), sent

        # Blank, long, repeated and existing titles are dropped, and the rest capped at five.
        result, sent = reply(titles=[
            " Pick  a host ", "pick a host", "BUY DOMAIN", "", "x" * 41, "A", "B", "C", "D", "E"])
        self.assertEqual(result.status_code, 200, result.json)
        self.assertEqual(result.json["suggestions"], ["Pick a host", "A", "B", "C", "D"])
        self.assertEqual(json.loads(sent[0]["messages"][0]["content"])["existing_subtasks"], ["Buy domain"])
        saved = self.client.get(f"/api/projects/{pid}").json["projects"][0]["tasks"][0]
        self.assertEqual(len(saved["subtasks"]), 1)

        for case, expected in (
            ({"text": '{"titles": ["cut'}, 502), ({"text": '{"titles": 5}'}, 502),
            ({"titles": ["A"], "stop": "refusal"}, 502), ({"titles": ["Buy domain"]}, 502),
            ({"status": 401}, 503), ({"status": 429}, 503), ({"status": 500}, 502),
        ):
            with self.subTest(case=case):
                result, _ = reply(**case)
                self.assertEqual(result.status_code, expected)
                self.assertTrue(result.json["errors"][0])

        no_key = TypeError("Could not resolve authentication method.")
        with patch.object(suggest.anthropic, "Anthropic", side_effect=no_key):
            missing = self.client.post(url, json={})
        self.assertEqual(missing.status_code, 503)
        self.assertIn("API key", missing.json["errors"][0])

        self.client.get("/api/auth/logout")
        self.assertEqual(self.client.post(url, json={}).status_code, 401)
        self.client.post("/api/auth/login", json={
            "email": "theoneandonly@gmail.com", "password": "password4"})
        self.assertEqual(self.client.post(url, json={}).status_code, 403)
        self.client.get("/api/auth/logout")
        self.login()

    def test_task_and_subtask_priorities(self):
        self.login()
        workspace = self.client.post("/api/workspaces/", json={
            "name": "Priorities", "title": "Planning", "category": "General",
            "public_workspace": True, "public_project": True,
        }).json["workspace"]
        self.addCleanup(self.client.delete, f"/api/workspaces/{workspace['id']}")
        pid = workspace["projects"][0]["id"]
        fields = {"title": "Parent", "public": True, "project_id": pid}
        parent = self.client.post("/api/tasks/", json=fields).json["project"]["tasks"][0]
        self.assertEqual(parent["priority"], "Low")
        parent_url = f"/api/tasks/{parent['id']}"
        self.client.put(parent_url, json={**fields, "priority": "High"})

        # A subtask always starts at Low, even under a High priority parent.
        child_fields = {"title": "Child", "public": True, "task_id": parent["id"]}
        result = self.client.post("/api/subtasks/", json=child_fields)
        child = result.json["project"]["tasks"][0]["subtasks"][0]
        self.assertEqual(child["priority"], "Low")
        child_url = f"/api/subtasks/{child['id']}"
        self.client.put(child_url, json={**child_fields, "priority": "Medium"})
        self.client.put(parent_url, json={**fields, "title": "Renamed"})
        self.client.put(child_url, json={**child_fields, "title": "Renamed child"})
        saved = self.client.get(f"/api/projects/{pid}").json["projects"][0]["tasks"][0]
        self.assertEqual(saved["priority"], "High")
        self.assertEqual(saved["subtasks"][0]["priority"], "Medium")

    def test_optional_due_dates_and_assignment(self):
        # Use a fresh account so the six-row dashboard isn't filled by seeded tasks.
        result = self.client.post("/api/auth/signup", json={
            "firstName": "Test", "lastName": "Dates", "username": "date.tester",
            "email": "dates@example.test", "password": "test-dates",
        })
        self.assertEqual(result.status_code, 200)
        uid = result.json["id"]
        workspace = self.client.post("/api/workspaces/", json={
            "name": "No deadlines", "title": "Optional dates", "category": "General",
            "public_workspace": True, "public_project": True,
        }).json["workspace"]
        self.addCleanup(self.client.delete, f"/api/workspaces/{workspace['id']}")
        pid = workspace["projects"][0]["id"]
        project_url = f"/api/projects/{pid}"
        task = self.client.post("/api/tasks/", json={
            "project_id": pid, "title": "No date", "public": True, "due": None,
            "assignee": {"id": uid},
        }).json["project"]["tasks"][0]
        self.assertIsNone(task["due"])
        child = self.client.post("/api/subtasks/", json={
            "task_id": task["id"], "title": "No date either", "public": True,
        }).json["project"]["tasks"][0]["subtasks"][0]
        self.assertIsNone(child["due"])
        for kind, item in (("tasks", task), ("subtasks", child)):
            path = f"/api/{kind}/{item['id']}"
            def read_item():
                parent = self.client.get(project_url).json["projects"][0]["tasks"][0]
                return parent if kind == "tasks" else parent["subtasks"][0]

            fields = {"public": True, "title": item["title"], "assignee": {"id": uid}}
            result = self.client.put(path, json={**fields, "due": "2030-05-08T12:00"})
            self.assertEqual(result.status_code, 201, result.data)
            original = read_item()["due"]
            self.assertTrue(original)
            if kind == "subtasks":
                ranked = self.client.get("/api/tasks/priority").json["tasks"]
                self.assertEqual([row["due"] for row in ranked], [original, None])
            self.client.put(path, json={**fields, "about": "No date change"})
            self.assertEqual(read_item()["due"], original)
            self.assertEqual(self.client.put(path, json={**fields, "due": "invalid"}).status_code, 400)
            self.assertEqual(read_item()["due"], original)
            self.client.put(path, json={**fields, "due": None if kind == "tasks" else ""})
            self.assertIsNone(read_item()["due"])
            self.assertEqual(read_item()["assignee"]["id"], uid)
            if kind == "tasks":
                # Keep the undated parent assigned while testing its dated child.
                continue
            self.client.put(path, json={**fields, "assignee": {"id": None}})
            self.assertIsNone(read_item()["assignee"])
            self.assertIsNone(read_item()["due"])
