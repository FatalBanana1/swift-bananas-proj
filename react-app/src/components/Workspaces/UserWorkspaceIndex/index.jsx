import { useState } from "react";
import { Link } from "react-router-dom";
import { useResource, dateLabel, workspaceUrl } from "../../../api";
import { Mark, Waiting, Pages, Icon, Avatar } from "../../../UI";
const views = {
  user: ["My workspaces", "/user"],
  all: ["Explore workspaces", ""],
  favs: ["Favorites", "/favs/all"],
};

export default function Workspaces({ type }) {
  const [page, change] = useState(1);
  const [list, toggle] = useState(false);
  const [title, path] = views[type];
  const resource = useResource("workspaces" + path + "?page=" + page);
  const { allWorkspaces: items, total } = resource.data || {};
  return (
    <>
      <div className="page-head">
        <div>
          <h1>{title}</h1>
          <p>{total != null && total + " workspace" + (total === 1 ? "" : "s")}</p>
        </div>
        <div className="switch">
          {["grid", "menu"].map((icon, i) => (
            <button
              className="icon-btn"
              key={icon}
              aria-pressed={list === !!i}
              aria-label={i ? "List view" : "Grid view"}
              onClick={() => toggle(!!i)}
            >
              <Icon name={icon} />
            </button>
          ))}
        </div>
      </div>
      {!items ? (
        <Waiting resource={resource} />
      ) : !total ? (
        <div className="empty">
          No workspaces here yet.
          <Link className="text-link" to="/workspaces/all">
            Explore workspaces
          </Link>
        </div>
      ) : (
        <>
          <div className={list ? "line-list" : "tiles spaces"}>
            {items.map((w) => (
              <Link to={workspaceUrl(w.id)} key={w.id} className="panel space-card">
                <div className="inline">
                  <Mark item={w} />
                  <div className="cut">
                    <h3>{w.name}</h3>
                    <small>
                      {w.category} · {w.public ? "Public" : "Private"}
                    </small>
                  </div>
                  {w.fav && (
                    <span className="gold">
                      <Icon name="star" filled size={16} />
                    </span>
                  )}
                </div>
                <p>
                  {w.about || "Created by " + w.creator.username + " on " + dateLabel(w.created_at)}
                </p>
                <div className="between">
                  <div className="inline">
                    <div className="stack">
                      {w.team.slice(0, 3).map((m) => (
                        <Avatar key={m.id} user={m.user} />
                      ))}
                    </div>
                    <small>
                      {w.team_count} member{w.team_count !== 1 && "s"}
                    </small>
                  </div>
                  <span className="tag">
                    {!w.access ? "View workspace" : w.approval ? w.access : "Pending"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <Pages
            total={total}
            page={page}
            size={10}
            change={(n) => {
              change(n);
              window.scrollTo(0, 0);
            }}
          />
        </>
      )}
    </>
  );
}
