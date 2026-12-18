import { useState, useEffect } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authenticate } from "./store/session";
import Shell from "./components/Navigation";
import Home from "./components/HomePage";
import Landing, { Auth } from "./components/Splash";
import Workspaces from "./components/Workspaces/UserWorkspaceIndex";
import Workspace from "./components/Workspaces/WorkSpaceDetails";
import Project from "./components/Projects/ProjectDetails";
import Notes from "./components/MyNotes";
import Inbox from "./components/Notifications/NotificationIndex";
import People from "./components/User/UsersList";
import { Waiting } from "./UI";

export default function App() {
  const [state, set] = useState("loading");
  const user = useSelector((s) => s.session.user);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(authenticate())
      .then(() => set("ready"))
      .catch(() => set("error"));
  }, [dispatch]);
  if (state === "loading") return <Waiting />;
  if (state === "error")
    return (
      <div className="empty" role="alert">
        Swift could not reach the server.{" "}
        <button className="btn" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  const project = <Project />;
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {["login", "sign-up"].map((path) => (
        <Route
          path={path}
          key={path}
          element={
            user ? <Navigate to="/home" replace /> : <Auth key={path} signup={path === "sign-up"} />
          }
        />
      ))}
      <Route element={user ? <Shell key={user.id} /> : <Navigate to="/" replace />}>
        <Route path="home" element={<Home />} />
        <Route path="notes" element={<Notes />} />
        <Route path="inbox" element={<Inbox />} />
        <Route path="users/:userId?" element={<People />} />
        {["all", "user", "favs"].map((type) => (
          <Route
            key={type}
            path={"workspaces/" + type}
            element={<Workspaces key={type} type={type} />}
          />
        ))}
        <Route path="workspaces/:workspaceId" element={<Workspace />} />
        <Route path="workspaces/:workspaceId/:projectId/:taskId?/:subtaskId?" element={project} />
        <Route path="tasks/user" element={<Navigate to="/home" replace />} />
      </Route>
      <Route
        path="*"
        element={
          <main className="empty">
            <h1>Page not found</h1>
            <Link className="btn" to={user ? "/home" : "/"}>
              Back to Swift
            </Link>
          </main>
        }
      />
    </Routes>
  );
}
