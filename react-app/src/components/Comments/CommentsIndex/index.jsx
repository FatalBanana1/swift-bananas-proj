import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useResource, useAction, api, dateLabel } from "../../../api";
import { Field, Avatar, Icon, Waiting, Confirm, DialogForm, ErrorText } from "../../../UI";

export default function Discussion({ workspaceId = null, projectId = null, access, reload }) {
  const { user } = useOutletContext();
  const resource = useResource("comments/" + (workspaceId || 0) + "/" + (projectId || 0));
  const [editing, edit] = useState(null),
    [deleting, remove] = useState(null);
  const [message, type] = useState("");
  const { run, busy, error } = useAction();
  const refresh = () => {
    resource.reload();
    reload();
  };
  async function post() {
    await api("comments/", "POST", {
      message: message.trim(),
      workspace_id: workspaceId,
      project_id: projectId,
      public: true,
      access,
    });
    type("");
    refresh();
  }
  async function like(comment, mine) {
    const item = { comment_id: comment.id, access, award: null };
    if (mine) await api("likes/" + mine.id, "DELETE", { ...item, id: mine.id });
    else await api("likes/", "POST", item);
    resource.reload();
  }
  async function update(data) {
    await api("comments/" + editing.id, "PUT", {
      ...editing,
      message: data.message.trim(),
      access,
    });
    resource.reload();
  }
  async function erase() {
    await api("comments/" + deleting.id, "DELETE", { id: deleting.id, access });
    refresh();
  }
  const items = resource.data?.comments;
  return (
    <section className="panel padded discussion">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(post);
        }}
      >
        <Field label="Comment">
          <textarea
            placeholder="Write a comment…"
            maxLength="1000"
            required
            rows="3"
            value={message}
            onChange={(e) => type(e.target.value)}
          />
        </Field>
        <div className="actions">
          <button disabled={busy || !message.trim()} className="btn primary">
            Post comment
          </button>
        </div>
      </form>
      <ErrorText error={error} />
      {!items ? (
        <Waiting resource={resource} />
      ) : !items.length ? (
        <p className="empty">No comments yet.</p>
      ) : (
        [...items].reverse().map((c) => {
          const mine = c.likes.find((l) => l.creator === user.id);
          return (
            <article className="notice" key={c.id}>
              <Avatar user={c.creator} />
              <div>
                <strong>{c.creator.username}</strong> <small> · {dateLabel(c.created_at)}</small>
                <p className="unread">{c.message}</p>
                <div className="inline">
                  <button
                    className={"inline " + (mine ? "rose" : "muted")}
                    aria-label={mine ? "Unlike" : "Like"}
                    aria-pressed={!!mine}
                    onClick={() => run(() => like(c, mine))}
                  >
                    <i className={(mine ? "fa-solid" : "fa-regular") + " fa-heart"} />
                    {c.likes.length}
                  </button>
                  {(access === "Owner" || c.creator.id === user.id) && (
                    <>
                      {c.creator.id === user.id && (
                        <button
                          className="icon-btn"
                          aria-label="Edit comment"
                          onClick={() => edit(c)}
                        >
                          <Icon name="edit" size={16} />
                        </button>
                      )}
                      <button
                        className="icon-btn"
                        aria-label="Delete comment"
                        onClick={() => remove(c)}
                      >
                        <Icon name="trash" size={16} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })
      )}
      {editing && (
        <DialogForm title="Edit comment" close={() => edit(null)} submit={update}>
          <Field label="Comment">
            <textarea
              name="message"
              required
              rows="5"
              defaultValue={editing.message}
              maxLength="1000"
            />
          </Field>
        </DialogForm>
      )}
      {deleting && <Confirm title="Delete comment?" close={() => remove(null)} submit={erase} />}
    </section>
  );
}
