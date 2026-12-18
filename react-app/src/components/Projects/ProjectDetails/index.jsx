import { useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { api, useAction, useResource, workspaceUrl } from "../../../api";
import { Field, Icon, Waiting, ErrorText, Visibility, DialogForm, Confirm } from "../../../UI";
import { projectProgress, canEdit } from "../../Tasks/actions";
import Tasks from "../../Tasks/TaskIndex";
import Members from "../../Memberships/MemberIndex";
import Discussion from "../../Comments/CommentsIndex";

export default function Project() {
  const { projectId } = useParams();
  return <Details key={projectId} id={projectId} />;
}
function Details({ id }) {
  const { user } = useOutletContext(),
    navigate = useNavigate();
  const resource = useResource("projects/" + id);
  const [tab, show] = useState("Tasks"),
    [modal, open] = useState(null);
  const { run, error } = useAction();
  const close = () => open(null);
  if (!resource.data) return <Waiting resource={resource} />;
  const p = resource.data.projects[0],
    url = workspaceUrl(p.workspace.id);
  const manage = p.access === "Owner" || (canEdit(p) && !p.public && p.creator.id === user.id);
  if (!p.approval || (!p.public && p.creator.id !== user.id))
    return (
      <div className="empty">
        You don’t have access to this project.
        <Link className="text-link" to={url}>
          View workspace
        </Link>
      </div>
    );
  const { completion, item_count, completed_count } = projectProgress(p, user);
  function apply(project) {
    if (project?.tasks) resource.set({ projects: [project] });
    else resource.reload();
  }
  async function update(changes) {
    const { tasks, team, ...project } = p;
    await api("projects/" + p.id, "PUT", { ...project, ...changes });
    resource.reload();
  }
  async function erase() {
    await api("projects/" + p.id, "DELETE", {});
    navigate(url);
  }
  return (
    <>
      <Link className="crumb" to={url}>
        {p.workspace.name} <Icon name="right" size={15} /> Project
      </Link>
      <div className="page-head detail-title">
        <h1>{p.title}</h1>
        <div className="actions">
          {manage && (
            <>
              <button
                className={"icon-btn " + (p.pinned ? "gold" : "")}
                aria-label="Toggle pin"
                onClick={() => run(() => update({ pinned: !p.pinned }))}
              >
                <Icon name="pin" filled={p.pinned} />
              </button>
              <button className="btn" onClick={() => open("edit")}>
                <Icon name="edit" size={16} />
                Edit project
              </button>
            </>
          )}
          {(manage || (canEdit(p) && p.creator.id === user.id)) && (
            <button className="icon-btn" aria-label="Delete project" onClick={() => open("delete")}>
              <Icon name="trash" />
            </button>
          )}
        </div>
      </div>
      <div className="summary">
        <span className="tag">{p.public ? "Team project" : "Private"}</span>
        <span className="progress-summary">
          <progress max="100" value={completion} aria-label="Project progress" />
          <small>{completion}% complete</small>
        </span>
        {item_count > 0 && (
          <small className="item-total">
            {completed_count} of {item_count} done
          </small>
        )}
        {p.complete && <span className="tag mint">Marked complete</span>}
      </div>
      {p.about && <p className="description">{p.about}</p>}
      <ErrorText error={error} />
      <div className="tabs detail-tabs">
        {["Tasks", "Comments", "Members"].map((name, i) => (
          <button key={name} aria-pressed={tab === name} onClick={() => show(name)}>
            {name}{" "}
            <span className="count">
              {
                [
                  p.tasks.filter((t) => t.public || t.creator.id === user.id).length,
                  p.comments_count,
                  p.team.length,
                ][i]
              }
            </span>
          </button>
        ))}
      </div>
      {tab === "Comments" ? (
        <Discussion projectId={p.id} access={p.access} reload={resource.reload} />
      ) : tab === "Members" ? (
        <Members team={p.team} access={p.access} reload={resource.reload} />
      ) : (
        <Tasks project={p} reload={resource.reload} apply={apply} />
      )}
      {modal === "edit" && (
        <DialogForm
          title="Edit project"
          close={close}
          submit={({ title, about, visibility, complete }) =>
            update({
              title: title.trim(),
              about: about.trim(),
              public: visibility === "true",
              complete: !!complete,
            })
          }
        >
          <Field label="Title">
            <input name="title" required pattern=".*\S.*" maxLength="40" defaultValue={p.title} />
          </Field>
          <Field label="Description">
            <textarea name="about" rows="4" defaultValue={p.about || ""} maxLength="255" />
          </Field>
          {p.access === "Owner" && (
            <>
              <Visibility value={p.public} />
              {p.public && (
                <small>
                  Making a project private clears its assignments and limits access to its creator.
                </small>
              )}
            </>
          )}
          <label className="inline">
            <input name="complete" type="checkbox" defaultChecked={p.complete} />
            Mark project complete
          </label>
        </DialogForm>
      )}
      {modal === "delete" && (
        <Confirm title="Delete project?" close={close} submit={erase}>
          This permanently deletes {p.title} and all its tasks.
        </Confirm>
      )}
    </>
  );
}
