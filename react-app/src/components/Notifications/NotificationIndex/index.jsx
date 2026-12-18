import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useAction, useResource, api, dateLabel } from "../../../api";
import { Icon, Waiting, Pages, Avatar, ErrorText } from "../../../UI";

export default function Inbox() {
  const { refreshCount } = useOutletContext();
  const [filter, choose] = useState("all");
  const [page, change] = useState(1);
  const res = useResource("nots" + (filter === "all" ? "" : "/unread") + "?page=" + page);
  const { run, error, busy } = useAction();
  const { nots, unread, total } = res.data || {};
  async function read(id) {
    await api("nots/" + id, "PUT", { id });
    refreshCount();
    if (filter === "unread" && page > 1 && nots.length === 1) change(page - 1);
    else res.reload();
  }
  return (
    <>
      <div className="page-head">
        <h1>Inbox</h1>
      </div>
      <section className="panel padded">
        <div className="tabs">
          {["all", "unread"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                choose(f);
                change(1);
              }}
            >
              {f === "all" ? "All notifications" : "Unread"}{" "}
              {res.data && <span className="count">{f === "all" ? total : unread}</span>}
            </button>
          ))}
        </div>
        <ErrorText error={error} />
        {!nots ? (
          <Waiting resource={res} />
        ) : nots.length ? (
          nots.map((n) => (
            <div className="notice" key={n.id}>
              <Avatar user={n.creator} />
              <div>
                <strong>{n.creator.username}</strong> <small> · {dateLabel(n.created_at)}</small>
                <p className={!n.read ? "unread" : ""}>
                  {n.message.replace(/^\w+ Notification: /, "")}
                </p>
              </div>
              {!n.read && (
                <button
                  className="btn secondary"
                  disabled={busy}
                  onClick={() => run(() => read(n.id))}
                  aria-label="Mark as read"
                >
                  <Icon name="check" size={16} />
                  <span>Mark read</span>
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="empty">You’re all caught up.</div>
        )}
      </section>
      <Pages
        size={20}
        total={(filter === "all" ? total : unread) || 0}
        page={page}
        change={(n) => {
          change(n);
          window.scrollTo(0, 0);
        }}
      />
    </>
  );
}
