import { useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { api, useAction, useResource, workspaceUrl } from "../../../api";
import {
  Field,
  Icon,
  Waiting,
  Mark,
  ErrorText,
  Visibility,
  DialogForm,
  Confirm,
} from "../../../UI";
import { projectProgress } from "../../Tasks/actions";
import Members from "../../Memberships/MemberIndex";
import Discussion from "../../Comments/CommentsIndex";
import { Category } from "../CreateWorkspace";

function ProjectMeter({ project, user }) {
  // An already-running older Flask instance only counts parent tasks on cards.
  const details = useResource(project.item_count == null ? "projects/" + project.id : null);
  const pending = project.item_count == null && !details.data && !details.error;
  const { completion } = projectProgress(details.data?.projects[0] || project, user);
  return (
    <div className="between">
      <progress
        aria-label={project.title + " progress"}
        max="100"
        value={pending ? undefined : completion}
      />
      <small>{pending ? "..." : completion + "%"}</small>
    </div>
  );
}

export default function Workspace() {
  const { workspaceId } = useParams();
  return <Details key={workspaceId} id={workspaceId} />;
}
function Details({ id }) {
  const navigate = useNavigate();
  const { user, refreshFavorites } = useOutletContext();
  const resource = useResource("workspaces/" + id);
  const [tab, show] = useState("Projects"),
    [modal, open] = useState(null);
  const { run, error, busy } = useAction();
  if (!resource.data) return <Waiting resource={resource} />;
  const w = resource.data.workspace;
  const owner = w.approval && w.access === "Owner",
    editor = owner || (w.approval && w.access === "Edit");
  const projects = w.projects
    .filter((p) => p.public || p.creator.id === user.id)
    .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  const close = () => open(null);
  const reload = () => {
    resource.reload();
    refreshFavorites();
  };
  async function favorite() {
    const m = w.team.find((m) => m.user.id === user.id);
    await api("memberships/" + m.id, "PUT", {
      id: m.id,
      access: m.access,
      approval: m.approval,
      favorite: !w.fav,
    });
    reload();
  }
  async function join() {
    await api("memberships/", "POST", {
      workspace_id: w.id,
      user_id: user.id,
      favorite: false,
      access: "View",
      approval: false,
    });
    reload();
  }
  async function edit({ name, visibility, category, about }) {
    await api("workspaces/" + id, "PUT", {
      id: w.id,
      access: w.access,
      name: name.trim(),
      public: visibility === "true",
      category,
      about: about.trim(),
    });
    reload();
  }
  async function erase() {
    await api("workspaces/" + id, "DELETE", { access: w.access });
    refreshFavorites();
    navigate("/workspaces/user");
  }
  async function create({ title, visibility }) {
    const { project } = await api("projects/", "POST", {
      title: title.trim(),
      public: owner && visibility === "true",
      workspace_id: w.id,
    });
    navigate(workspaceUrl(id) + "/" + project.id);
  }
  async function update(p, changes) {
    await api("projects/" + p.id, "PUT", {
      ...p,
      ...changes,
      access: w.access,
      workspace: { id: w.id },
    });
    resource.reload();
  }
  return (
    <>
      <Link className="crumb" to="/workspaces/user">
        My workspaces <Icon name="right" size={15} /> Workspace
      </Link>
      <div className="page-head detail-title">
        <div className="inline">
          <Mark item={w} />
          <h1>{w.name}</h1>
        </div>
        <div className="actions">
          {w.approval ? (
            <button
              className={"icon-btn " + (w.fav ? "gold" : "")}
              disabled={busy}
              aria-label={w.fav ? "Remove from favorites" : "Add to favorites"}
              title="Favorite"
              onClick={() => run(favorite)}
            >
              <Icon name="star" size={21} filled={w.fav} />
            </button>
          ) : w.access ? (
            <span className="tag">Request pending</span>
          ) : (
            <button className="btn primary" disabled={busy} onClick={() => run(join)}>
              Request to join
            </button>
          )}
          {owner && (
            <>
              <button className="btn" onClick={() => open("edit")}>
                <Icon name="edit" size={16} />
                Edit workspace
              </button>
              <button
                className="icon-btn"
                aria-label="Delete workspace"
                onClick={() => open("delete")}
              >
                <Icon name="trash" />
              </button>
            </>
          )}
        </div>
      </div>
      <div className="summary">
        <span className="tag">{w.category}</span>
        <small>
          {w.public ? "Public" : "Private"} · Created by {w.creator.username}
        </small>
        {w.approval && <small>· {w.access} access</small>}
      </div>
      {w.about && <p className="description">{w.about}</p>}
      <ErrorText error={error} />
      {w.approval ? (
        <>
          <div className="tabs detail-tabs">
            {["Projects", "Discussion", "Members"].map((name, i) => (
              <button key={name} aria-pressed={tab === name} onClick={() => show(name)}>
                {name}{" "}
                <span className="count">
                  {[projects.length, w.comments_count, w.team.length][i]}
                </span>
              </button>
            ))}
          </div>
          {tab === "Discussion" ? (
            <Discussion workspaceId={w.id} access={w.access} reload={resource.reload} />
          ) : tab === "Members" ? (
            <Members team={w.team} access={w.access} reload={reload} />
          ) : (
            <>
              <div className="between subhead">
                <h2>Projects</h2>
                {editor && (
                  <button className="btn primary" onClick={() => open("project")}>
                    <Icon name="plus" />
                    New project
                  </button>
                )}
              </div>
              <div className="tiles">
                {projects.map((p) => {
                  const manage = owner || (editor && !p.public && p.creator.id === user.id);
                  return (
                    <article key={p.id} className="panel padded project-card">
                      <div className="between">
                        <span className="inline muted">
                          <Icon name={p.public ? "folder" : "lock"} />
                          {p.public ? "Team project" : "Private"}
                        </span>
                        <div className="inline">
                          {manage && (
                            <button
                              className={"icon-btn " + (p.complete ? "mint" : "")}
                              title={p.complete ? "Reopen project" : "Complete project"}
                              onClick={() => run(() => update(p, { complete: !p.complete }))}
                            >
                              <Icon name="task" />
                            </button>
                          )}
                          {(manage || p.pinned) && (
                            <button
                              disabled={!manage}
                              className={"icon-btn " + (p.pinned ? "gold" : "")}
                              title={p.pinned ? "Unpin project" : "Pin project"}
                              onClick={() => run(() => update(p, { pinned: !p.pinned }))}
                            >
                              <Icon name="pin" filled={p.pinned} />
                            </button>
                          )}
                        </div>
                      </div>
                      <Link to={workspaceUrl(id) + "/" + p.id}>
                        <h2>
                          {p.title} <Icon name="right" size={16} />
                        </h2>
                        <p>{p.about || "Created by " + p.creator.username}</p>
                        <ProjectMeter project={p} user={user} />
                      </Link>
                    </article>
                  );
                })}
              </div>
              {!projects.length && <div className="empty">No projects yet.</div>}
            </>
          )}
        </>
      ) : (
        <div className="panel empty">
          {w.access
            ? "Waiting for a workspace owner to approve your request."
            : "Join this workspace to see its projects."}
        </div>
      )}
      {modal === "edit" && (
        <DialogForm title="Edit workspace" close={close} submit={edit}>
          <Field label="Name">
            <input name="name" defaultValue={w.name} required pattern=".*\S.*" maxLength="40" />
          </Field>
          <Field label="Description">
            <textarea rows="4" name="about" defaultValue={w.about || ""} maxLength="255" />
          </Field>
          <div className="pair">
            <Category value={w.category} />
            <Visibility value={w.public} />
          </div>
        </DialogForm>
      )}
      {modal === "delete" && (
        <Confirm title="Delete workspace?" close={close} submit={erase}>
          All projects, tasks and discussions in {w.name} will be deleted permanently.
        </Confirm>
      )}
      {modal === "project" && (
        <DialogForm title="New project" close={close} submit={create} button="Create project">
          <Field label="Project name">
            <input name="title" required autoFocus maxLength="40" pattern=".*\S.*" />
          </Field>
          {owner ? (
            <Visibility />
          ) : (
            <p>Only owners can create public projects. Your project will be private.</p>
          )}
        </DialogForm>
      )}
    </>
  );
}
