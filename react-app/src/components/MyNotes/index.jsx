import { useState } from "react";
import { Link } from "react-router-dom";
import { api, useAction, useResource, dateLabel } from "../../api";
import { Field, RequiredMark, Icon, DialogForm, Confirm, ErrorText, Waiting } from "../../UI";

async function save(note, text) {
  if (!text.trim()) throw new Error("Write something before saving.");
  const data = note || (await api("comments/user", "POST", { message: text.trim() })).comment;
  // Older local Flask sessions create a blank note and need a second save.
  if (!note && data.message === text.trim()) return;
  await api("comments/" + data.id, "PUT", {
    id: data.id,
    message: text.trim(),
    workspace_id: null,
    project_id: null,
    access: "Owner",
    public: false,
  });
}
export function QuickNote() {
  const [text, type] = useState("");
  const [saved, show] = useState(false);
  const { run, error, busy } = useAction();
  function submit(e) {
    e.preventDefault();
    run(async () => {
      await save(null, text);
      type("");
      show(true);
    });
  }
  return (
    <form className="panel quick" onSubmit={submit}>
      <div className="between panel-head">
        <h2>
          <Icon name="note" size={20} />
          <span>
            Quick note
            <RequiredMark />
          </span>
        </h2>
        <Link className="text-link" to="/notes">
          My notes <Icon name="arrow" size={15} />
        </Link>
      </div>
      <textarea
        aria-label="Quick note"
        required
        placeholder="Jot down an idea…"
        value={text}
        onChange={(e) => {
          type(e.target.value);
          show(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) submit(e);
        }}
        disabled={busy}
      />
      <ErrorText error={error} />
      <div className="between">
        <small role="status">{saved ? "Saved to My notes" : "Ctrl + Enter to save"}</small>
        <button className="btn secondary" disabled={!text.trim() || busy}>
          Save note
        </button>
      </div>
    </form>
  );
}
export default function Notes() {
  const resource = useResource("comments/user");
  const [editing, edit] = useState(null);
  const [deleting, remove] = useState(null);
  const [query, filter] = useState("");
  const notes = resource.data?.comments.filter((n) =>
    n.message.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <div className="page-head">
        <h1>My notes</h1>
        <button className="btn primary" onClick={() => edit({})}>
          <Icon name="plus" />
          New note
        </button>
      </div>
      <input
        className="filter"
        aria-label="Search notes"
        placeholder="Search notes"
        value={query}
        onChange={(e) => filter(e.target.value)}
      />
      {!notes ? (
        <Waiting resource={resource} />
      ) : !notes.length ? (
        <p className="empty">
          {query ? "No matching notes." : "Your private notes will appear here."}
        </p>
      ) : (
        <div className="tiles">
          {notes.map((n) => (
            <article className="panel note" key={n.id}>
              <button className="note-text" onClick={() => edit(n)}>
                {n.message || "Blank note"}
              </button>
              <div className="between">
                <small>{dateLabel(n.updated_at)}</small>
                <div className="actions">
                  <button className="icon-btn" aria-label="Edit note" onClick={() => edit(n)}>
                    <Icon name="edit" />
                  </button>
                  <button className="icon-btn" aria-label="Delete note" onClick={() => remove(n)}>
                    <Icon name="trash" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      {editing && (
        <DialogForm
          title={editing.id ? "Edit note" : "New note"}
          close={() => edit(null)}
          button="Save note"
          submit={async (data) => {
            await save(editing.id ? editing : null, data.message);
            resource.reload();
          }}
        >
          <Field label="Note">
            <textarea
              name="message"
              rows="9"
              autoFocus
              required
              defaultValue={editing.message}
              placeholder="Write a note…"
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.ctrlKey || e.metaKey))
                  e.currentTarget.form.requestSubmit();
              }}
            />
          </Field>
        </DialogForm>
      )}
      {deleting && (
        <Confirm
          title="Delete note?"
          close={() => remove(null)}
          submit={async () => {
            await api("comments/" + deleting.id, "DELETE", { id: deleting.id, access: "Owner" });
            resource.reload();
          }}
        />
      )}
    </>
  );
}
