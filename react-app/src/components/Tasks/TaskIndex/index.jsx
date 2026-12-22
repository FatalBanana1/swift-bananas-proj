import { useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { api, dateLabel, useAction } from "../../../api";
import { Icon, Avatar, ErrorText } from "../../../UI";
import { canEdit, saveTask, visibleTasks, itemKey } from "../actions";
import CompleteTaskDialog, { needsConfirm } from "../complete-task-dialog";
import TaskPanel from "./TaskPanel";
import "./tasks.css";

function Status({ task }) {
  const tone = task.complete
    ? "mint"
    : task.status === "At Risk"
    ? "gold"
    : task.status === "Off Track"
    ? "rose"
    : "blue";
  return (
    <span className={"tag " + tone}>{task.complete ? "Done" : task.status || "On Track"}</span>
  );
}

function ChildMeter({ items }) {
  const done = items.filter((s) => s.complete).length;
  return (
    <span className="child-meter" title={done + " of " + items.length + " subtasks complete"}>
      <progress aria-label="Subtasks complete" value={done} max={items.length} />
      <small>
        {done}/{items.length}
      </small>
    </span>
  );
}

export default function Tasks({ project, reload, apply }) {
  const { user } = useOutletContext();
  const { taskId, subtaskId } = useParams();
  const navigate = useNavigate();
  const [creating, create] = useState(null);
  const [collapsed, collapse] = useState({});
  const [filter, choose] = useState("All tasks");
  const [drafts, store] = useState({});
  const [confirming, confirm] = useState(null);
  const { busy, error, run } = useAction();
  const url = "/workspaces/" + project.workspace.id + "/" + project.id;
  const tasks = visibleTasks(project, user);
  const parent = tasks.find((t) => t.id === Number(taskId));
  const selected = subtaskId ? parent?.subtasks.find((t) => t.id === Number(subtaskId)) : parent;
  const edit = canEdit(project);
  const open = !!(taskId || creating);
  const matches = (t) =>
    filter === "All tasks" || (filter === "Completed" ? t.complete : !t.complete);
  const groups = tasks
    .map((task) => ({ task, children: task.subtasks.filter(matches) }))
    .filter((g) => matches(g.task) || g.children.length);
  const link = (t) => url + "/" + (t.task_id ? t.task_id + "/" : "") + t.id;
  const sequence = groups.flatMap(({ task, children }) => [task, ...children]);
  const position = selected ? sequence.findIndex((t) => itemKey(t) === itemKey(selected)) : -1;
  const draftKey = creating
    ? "new-" + (creating.parent?.id || "task")
    : selected
    ? itemKey(selected)
    : null;
  function updateDraft(changes) {
    store((current) => {
      const next = { ...current };
      if (changes) next[draftKey] = changes;
      else delete next[draftKey];
      return next;
    });
  }
  function close() {
    if (creating) create(null);
    else navigate(url, { replace: true });
  }
  function select(t) {
    create(null);
    navigate(link(t), { replace: !!taskId });
  }
  function add(parent) {
    if (parent) collapse((old) => ({ ...old, [parent.id]: false }));
    create({ parent });
  }
  async function setComplete(t, extra) {
    const complete = !t.complete;
    const data = await saveTask(project, { ...t, complete, ...extra });
    apply(data.project);
    // Fold a finished task's subtasks away, and show them again when it is reopened.
    if (!t.task_id) collapse((old) => ({ ...old, [t.id]: complete }));
  }
  async function toggle(t) {
    if (needsConfirm(t)) confirm(t);
    else await setComplete(t);
  }
  async function save(fields) {
    if (creating) {
      const task = creating.parent;
      const data = await api(task ? "subtasks/" : "tasks/", "POST", {
        ...fields,
        project_id: project.id,
        task_id: task?.id,
      });
      apply(data.project);
      if (task) collapse((old) => ({ ...old, [task.id]: false }));
      choose("All tasks");
      create(null);
    } else {
      const data = await saveTask(project, { ...selected, ...fields });
      apply(data.project);
    }
    updateDraft(null);
  }
  async function addSubtask(task, title) {
    const data = await api("subtasks/", "POST", {
      title,
      public: task.public,
      project_id: project.id,
      task_id: task.id,
    });
    apply(data.project);
  }
  async function erase() {
    await api((selected.task_id ? "subtasks/" : "tasks/") + selected.id, "DELETE", {
      project_id: project.id,
    });
    updateDraft(null);
    if (selected.task_id) select(parent);
    else close();
    reload();
  }
  function row(t, children = []) {
    const active = !creating && selected && itemKey(t) === itemKey(selected);
    const folded = !!collapsed[t.id];
    const hasChildren = children.length > 0;
    return (
      <div key={itemKey(t)} className={t.task_id ? "nested" : ""}>
        <div
          className={"task-row" + (active ? " current-task" : "")}
          onClick={(e) => {
            if (!e.target.closest("a,button") && !window.getSelection()?.toString()) select(t);
          }}
        >
          <div className="task-name">
            {!t.task_id &&
              (hasChildren ? (
                <button
                  aria-label={(folded ? "Expand " : "Collapse ") + t.title}
                  aria-expanded={!folded}
                  className="icon-btn"
                  onClick={() => collapse({ ...collapsed, [t.id]: !folded })}
                >
                  <Icon name={folded ? "right" : "down"} size={15} />
                </button>
              ) : (
                <span className="indent" />
              ))}
            <button
              aria-label={(t.complete ? "Reopen " : "Complete ") + t.title}
              disabled={!edit || busy}
              onClick={() => run(() => toggle(t))}
              className={"check" + (t.complete ? " done" : "")}
            >
              <Icon name="check" size={14} />
            </button>
            <div className="task-label">
              <Link
                to={link(t)}
                replace={!!taskId}
                onClick={() => create(null)}
                aria-current={active ? "true" : undefined}
                className={t.complete ? "strike" : ""}
              >
                {t.title}
                {!t.public && <Icon name="lock" size={14} />}
              </Link>
              {!!t.subtasks?.length && <ChildMeter items={t.subtasks} />}
            </div>
          </div>
          <div className="inline assignee">
            {t.assignee ? (
              <>
                <Avatar user={t.assignee} />
                <small className="cut">{t.assignee.username}</small>
              </>
            ) : (
              <small>Unassigned</small>
            )}
          </div>
          <small
            className={
              "priority " +
              (t.priority === "High" ? "rose" : t.priority === "Medium" ? "gold" : "blue")
            }
          >
            {t.priority}
          </small>
          <small className="due">{dateLabel(t.due)}</small>
          <div>
            <Status task={t} />
          </div>
          {edit ? (
            <button className="icon-btn" aria-label={"Edit " + t.title} onClick={() => select(t)}>
              <Icon name="edit" size={16} />
            </button>
          ) : (
            <span />
          )}
        </div>
        {!folded && children.map((child) => row(child))}
      </div>
    );
  }
  return (
    <>
      <div className="between subhead">
        <select
          className="fit"
          aria-label="Filter tasks"
          value={filter}
          onChange={(e) => choose(e.target.value)}
        >
          <option>All tasks</option>
          <option>Incomplete</option>
          <option>Completed</option>
        </select>
        {edit && (
          <button className="btn primary" onClick={() => add(null)}>
            <Icon name="plus" />
            New task
          </button>
        )}
      </div>
      <ErrorText error={error} />
      <section className="panel task-table">
        <div className="task-row labels">
          <span>Task</span>
          <span>Assignee</span>
          <span>Priority</span>
          <span>Due date</span>
          <span>Status</span>
          <span />
        </div>
        {groups.length ? (
          groups.map((g) => row(g.task, g.children))
        ) : (
          <p className="empty">No tasks in this view.</p>
        )}
      </section>
      {open && (
        <TaskPanel
          project={project}
          task={creating ? null : selected}
          creating={creating}
          parent={creating ? creating.parent : subtaskId ? parent : null}
          draft={drafts[draftKey]}
          updateDraft={updateDraft}
          close={close}
          select={select}
          previous={position > 0 ? sequence[position - 1] : null}
          next={position >= 0 ? sequence[position + 1] : null}
          save={save}
          erase={erase}
          add={add}
          addSubtask={addSubtask}
          toggle={toggle}
          busy={busy}
          run={run}
          error={error}
        />
      )}
      {confirming && (
        <CompleteTaskDialog
          task={confirming}
          submit={() => setComplete(confirming, { complete_subtasks: true })}
          close={() => confirm(null)}
        />
      )}
    </>
  );
}
