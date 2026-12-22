import { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Field, Icon, ErrorText } from "../../../UI";
import AssigneePicker from "./AssigneePicker";
import SuggestSubtasks from "../suggest-subtasks";
import { canEdit, itemKey } from "../actions";

function localTime(date) {
  if (!date) return "";
  const value = new Date(date);
  return new Date(value.getTime() - value.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

export default function TaskPanel(props) {
  const { task, creating, parent, close, select, previous, next } = props;
  const panel = useRef(null);
  const key = creating ? "new-" + (parent?.id || "task") : task ? itemKey(task) : "unavailable";
  const section = parent ? "Subtask" : "Task";
  useEffect(() => {
    function handleEscape(event) {
      if (
        event.key === "Escape" &&
        !event.defaultPrevented &&
        !document.querySelector("dialog[open]")
      ) {
        event.preventDefault();
        close();
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [close]);
  useEffect(() => {
    panel.current.scrollTop = 0;
    const focus = creating ? panel.current.querySelector('[name="title"]') : panel.current;
    focus?.focus({ preventScroll: true });
  }, [key]);
  return (
    <aside ref={panel} className="task-drawer" aria-label={section + " details"} tabIndex={-1}>
      <header className="between drawer-head">
        <h2>
          <Icon name="task" />
          {creating ? "New " + section.toLowerCase() : section + " details"}
        </h2>
        <div className="inline">
          {!creating && (
            <>
              <button
                className="icon-btn previous"
                aria-label="Previous task"
                disabled={!previous}
                onClick={() => select(previous)}
              >
                <Icon name="right" />
              </button>
              <button
                className="icon-btn"
                aria-label="Next task"
                disabled={!next}
                onClick={() => select(next)}
              >
                <Icon name="right" />
              </button>
            </>
          )}
          <button
            className="icon-btn"
            onClick={close}
            aria-label="Close task panel"
            title="Close (Esc)"
          >
            <Icon name="close" size={20} />
          </button>
        </div>
      </header>
      {task || creating ? (
        <Editor key={key} {...props} />
      ) : (
        <div className="empty">This task is private or no longer exists.</div>
      )}
    </aside>
  );
}

function Editor({
  project,
  task,
  creating,
  parent,
  draft,
  updateDraft,
  select,
  save,
  erase,
  add,
  addSubtask,
  toggle,
  busy,
  run,
  error,
  close,
}) {
  const { user } = useOutletContext();
  const [deleting, confirm] = useState(false);
  const [saved, markSaved] = useState(false);
  const noun = parent ? "subtask" : "task";
  const edit = canEdit(project);
  const initial = {
    title: task?.title || "",
    about: task?.about || "",
    due: localTime(task?.due),
    priority: task?.priority || "Low",
    status: task?.status || "On Track",
    assignee: String(task?.assignee?.id || ""),
    visibility: String(task?.public ?? true),
  };
  const values = { ...initial, ...draft };
  const changed = Object.keys(values).some((k) => values[k] !== initial[k]);
  function change(name, value) {
    markSaved(false);
    updateDraft({ ...draft, [name]: value });
  }
  function field(name) {
    return {
      name,
      value: values[name],
      onChange: (e) => change(name, e.target.value),
    };
  }
  function submit(e) {
    e.preventDefault();
    if (!values.title.trim() || (!changed && !creating)) return;
    const due = values.due ? new Date(values.due) : null;
    run(async () => {
      await save({
        title: values.title.trim(),
        about: values.about,
        priority: values.priority,
        status: values.status,
        public: values.visibility === "true",
        assignee: { id: values.assignee ? Number(values.assignee) : null },
        due: !due
          ? null
          : creating
          ? due.toISOString().slice(0, 16)
          : values.due === initial.due
          ? task.due
          : due.toUTCString(),
      });
      markSaved(true);
    });
  }
  return (
    <form
      className="task-editor"
      onSubmit={submit}
      onKeyDown={(e) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && edit && !deleting) {
          e.preventDefault();
          e.currentTarget.requestSubmit();
        }
      }}
    >
      <div className="drawer-body">
        {parent &&
          (creating ? (
            <p>Part of {parent.title}</p>
          ) : (
            <button type="button" className="parent-link" onClick={() => select(parent)}>
              <Icon name="right" size={14} /> {parent.title}
            </button>
          ))}
        {task && (
          <div className="between">
            <button
              className={"inline completion-button" + (task.complete ? " mint" : "")}
              type="button"
              disabled={!edit || busy}
              onClick={() => run(() => toggle(task))}
            >
              <span className={"check" + (task.complete ? " done" : "")}>
                <Icon name="check" size={14} />
              </span>
              {task.complete ? "Completed" : edit ? "Mark complete" : "Incomplete"}
            </button>
            <small className="cut" title={task.creator.username}>
              By {task.creator.username}
            </small>
          </div>
        )}
        <fieldset disabled={!edit || busy}>
          <Field label="Title">
            <input
              {...field("title")}
              required
              maxLength="40"
              pattern=".*\S.*"
              placeholder="What needs to be done?"
            />
          </Field>
          <Field label="Description">
            <textarea
              {...field("about")}
              rows="3"
              maxLength="1000"
              placeholder={edit ? "Add a description…" : "No description"}
            />
          </Field>
          <AssigneePicker
            team={project.team}
            current={task?.assignee}
            value={values.assignee}
            onChange={(id) => change("assignee", id)}
          />
          <div className="due-field">
            <div className="between">
              <label htmlFor="task-due">Due date</label>
              {edit && values.due && (
                <button
                  type="button"
                  className="text-link"
                  aria-label="Clear due date"
                  onClick={() => change("due", "")}
                >
                  Clear
                </button>
              )}
            </div>
            <input id="task-due" type="datetime-local" {...field("due")} />
          </div>
          <div className="pair">
            <label>
              Priority
              <select {...field("priority")}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <label>
              Status
              <select {...field("status")}>
                <option>On Track</option>
                <option>At Risk</option>
                <option>Off Track</option>
              </select>
            </label>
          </div>
          <label>
            Visibility
            <select {...field("visibility")} disabled={task && task.creator.id !== user.id}>
              <option value="true">Team</option>
              <option value="false">Private to creator</option>
            </select>
          </label>
        </fieldset>
        {task && !parent && (
          <section className="drawer-subtasks">
            <div className="between">
              <h3>Subtasks</h3>
              {edit && (
                <button type="button" className="btn secondary" onClick={() => add(task)}>
                  <Icon name="plus" size={15} />
                  New subtask
                </button>
              )}
            </div>
            {task.subtasks.length > 0 && (
              <progress
                aria-label="Subtasks completed"
                max={task.subtasks.length}
                value={task.subtasks.filter((t) => t.complete).length}
              />
            )}
            {task.subtasks.map((child) => (
              <div className="inline sub-link" key={child.id}>
                <button
                  type="button"
                  className={"check" + (child.complete ? " done" : "")}
                  aria-label={(child.complete ? "Reopen " : "Complete ") + child.title}
                  disabled={!edit || busy}
                  onClick={() => run(() => toggle(child))}
                >
                  <Icon name="check" size={14} />
                </button>
                <button type="button" className="between" onClick={() => select(child)}>
                  <span className={child.complete ? "strike" : ""}>{child.title}</span>
                  <Icon name="right" size={16} />
                </button>
              </div>
            ))}
            {edit && !task.complete && (
              <SuggestSubtasks task={task} disabled={busy} addSubtask={addSubtask} />
            )}
          </section>
        )}
      </div>
      {edit && (
        <footer className="drawer-footer">
          <ErrorText error={error} />
          {deleting ? (
            <>
              <p>
                Delete this {noun}
                {parent ? "" : " and its subtasks"} permanently?
              </p>
              <div className="actions">
                <button className="btn" type="button" onClick={() => confirm(false)}>
                  Cancel
                </button>
                <button
                  className="btn danger"
                  type="button"
                  onClick={() => run(erase)}
                  disabled={busy}
                >
                  Delete {noun}
                </button>
              </div>
            </>
          ) : (
            <div className="between">
              {creating ? (
                <button
                  className="btn"
                  type="button"
                  onClick={() => {
                    updateDraft(null);
                    close();
                  }}
                >
                  Cancel
                </button>
              ) : (
                <button
                  className="icon-btn rose"
                  aria-label={"Delete " + noun}
                  type="button"
                  disabled={busy}
                  onClick={() => confirm(true)}
                >
                  <Icon name="trash" />
                </button>
              )}
              <div className="actions">
                {changed && !creating ? (
                  <button
                    type="button"
                    className="text-link"
                    disabled={busy}
                    onClick={() => updateDraft(null)}
                  >
                    Reset
                  </button>
                ) : (
                  saved &&
                  !changed && (
                    <small role="status" className="mint">
                      Saved
                    </small>
                  )
                )}
                <button
                  className="btn primary"
                  type="submit"
                  disabled={busy || (!creating && !changed) || !values.title.trim()}
                >
                  {creating ? "Create " + noun : "Save changes"}
                </button>
              </div>
            </div>
          )}
        </footer>
      )}
    </form>
  );
}
