import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useResource, useAction, api, dateLabel, taskUrl, workspaceUrl } from "../../api";
import { Icon, Mark, Waiting, ErrorText } from "../../UI";
import { QuickNote } from "../MyNotes";
import { saveTask, canEdit } from "../Tasks/actions";
import CompleteTaskDialog, { needsConfirm } from "../Tasks/complete-task-dialog";

function Greeting() {
  const { user } = useOutletContext();
  const today = new Date();
  const hour = today.getHours();
  const name = user.first_name || user.username;
  const zen = useResource("zen").data;
  return (
    <section className="hero">
      <div className="date">
        <Icon name="calendar" size={15} />
        {today.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })}
      </div>
      <h1>
        Good {hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening"},{" "}
        {name.charAt(0).toUpperCase() + name.slice(1)}
      </h1>
      {zen?.quote && !zen.quote.includes("Too many requests") ? (
        <p>
          “{zen.quote}” <span>— {zen.author}</span>
        </p>
      ) : (
        <p>Here’s what’s happening in your workspaces.</p>
      )}
    </section>
  );
}

function Tasks() {
  const { user } = useOutletContext();
  const [created, change] = useState(false);
  const [sort, order] = useState("default");
  const assigned = useResource("tasks/priority");
  const recent = useResource("tasks/mytasks");
  const resource = created ? recent : assigned;
  const [confirming, confirm] = useState(null);
  const { run, busy, error } = useAction();
  const items = [...(resource.data?.tasks || [])];
  if (sort === "date") {
    items.sort((a, b) => {
      if (!a.due || !b.due) return Number(!a.due) - Number(!b.due);
      return new Date(a.due) - new Date(b.due);
    });
  }
  if (sort === "name") items.sort((a, b) => a.title.localeCompare(b.title));
  async function toggle(item) {
    const {
      projects: [project],
    } = await api("projects/" + item.project.id);
    const parent = project.tasks.find((t) => t.id === (item.task_id || item.id));
    const task = item.task_id ? parent?.subtasks.find((s) => s.id === item.id) : parent;
    if (!task) throw new Error("This task is no longer available.");
    if (!canEdit(project, user, task)) throw new Error("You need edit access to change this task.");
    if (needsConfirm(task)) confirm({ project, task });
    else await setComplete(project, task);
  }
  async function setComplete(project, task, extra) {
    await saveTask(project, { ...task, complete: !task.complete, ...extra });
    assigned.reload();
    recent.reload();
  }
  return (
    <section className="panel home-tasks">
      <div className="between panel-head">
        <h2>
          <Icon name="task" size={21} />
          My tasks
        </h2>
        <label className="sort">
          <Icon name="sort" size={17} />
          {{ default: "Sort", date: "Due date", name: "Name" }[sort]}
          <Icon name="down" size={14} />
          <select aria-label="Sort tasks" value={sort} onChange={(e) => order(e.target.value)}>
            <option value="default">Default order</option>
            <option value="date">Due date</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>
      <div className="tabs">
        <button aria-pressed={!created} onClick={() => change(false)}>
          Assigned to me
        </button>
        <button aria-pressed={created} onClick={() => change(true)}>
          Recently created
        </button>
      </div>
      <ErrorText error={error} />
      {!resource.data ? (
        <Waiting resource={resource} />
      ) : !items.length ? (
        <div className="empty">{created ? "No tasks created yet." : "You’re all caught up."}</div>
      ) : (
        <div className="task-list">
          {items.slice(0, 6).map((t) => (
            <div key={taskUrl(t)} className="dash-task">
              <button
                className={"check" + (t.complete ? " done" : "")}
                disabled={busy}
                aria-label={(t.complete ? "Reopen " : "Complete ") + t.title}
                onClick={() => run(() => toggle(t))}
              >
                <Icon name="check" size={14} />
              </button>
              <Link to={taskUrl(t)}>
                <div className="cut">
                  <strong className={t.complete ? "strike" : ""}>{t.title}</strong>
                  <small>
                    {t.project.title || (t.task_id ? "Subtask" : "Task")}
                    {t.project.title && t.task_id ? " · Subtask" : ""}
                  </small>
                </div>
                {(t.status || t.complete) && (
                  <span
                    className={
                      "tag " +
                      (t.complete
                        ? "mint"
                        : t.status === "At Risk"
                        ? "gold"
                        : t.status === "Off Track"
                        ? "rose"
                        : "blue")
                    }
                  >
                    {t.complete ? "Done" : t.status}
                  </span>
                )}
                <time title={created ? "Created" : "Due"}>
                  <Icon name="calendar" size={14} />
                  {dateLabel(created ? t.created_at : t.due)}
                </time>
              </Link>
            </div>
          ))}
        </div>
      )}
      {confirming && (
        <CompleteTaskDialog
          task={confirming.task}
          submit={() =>
            setComplete(confirming.project, confirming.task, { complete_subtasks: true })
          }
          close={() => confirm(null)}
        />
      )}
    </section>
  );
}

function Recent() {
  const resource = useResource("tasks/workspaces");
  const spaces = resource.data?.workspaces;
  return (
    <section className="panel recents">
      <div className="between panel-head">
        <h2>
          <Icon name="layers" size={21} />
          Recent workspaces
        </h2>
        <Link className="text-link" to="/workspaces/user">
          View all <Icon name="arrow" size={15} />
        </Link>
      </div>
      {!spaces ? (
        <Waiting resource={resource} />
      ) : spaces.length ? (
        spaces.slice(0, 4).map((m) => (
          <Link className="recent" key={m.id} to={workspaceUrl(m.workspace.id)}>
            <Mark item={m.workspace} />
            <strong>{m.workspace.name}</strong>
            <small>{m.approval ? m.access : "Pending"}</small>
            <Icon name="right" size={15} />
          </Link>
        ))
      ) : (
        <Link className="empty" to="/workspaces/all">
          Explore workspaces
        </Link>
      )}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Greeting />
      <div className="dashboard">
        <Tasks />
        <div className="dash-right">
          <Recent />
          <QuickNote />
        </div>
      </div>
    </>
  );
}
