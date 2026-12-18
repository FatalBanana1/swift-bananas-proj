import { useState, useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/session";
import { useResource, displayName, workspaceUrl } from "../../api";
import { Avatar, Brand, Mark, Icon, Waiting } from "../../UI";
import CreateWorkspace from "../Workspaces/CreateWorkspace";

function Search() {
  const [query, set] = useState("");
  const [term, search] = useState("");
  const [index, select] = useState(0);
  const input = useRef(null);
  const navigate = useNavigate();
  const resource = useResource(term ? "search?query=" + encodeURIComponent(term) : null);
  const results = resource.data?.workspaces || [];
  useEffect(() => {
    const t = setTimeout(() => {
      search(query.trim());
      select(0);
    }, 180);
    return () => clearTimeout(t);
  }, [query]);
  useEffect(() => {
    function focus(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current.focus();
      }
    }
    window.addEventListener("keydown", focus);
    return () => window.removeEventListener("keydown", focus);
  }, []);
  function clear() {
    set("");
    search("");
    input.current.blur();
  }
  function key(e) {
    if (e.key === "Escape") clear();
    if (e.key === "Enter" && term === query.trim() && results[index]) {
      navigate(workspaceUrl(results[index].id));
      clear();
    }
    if (results.length && ["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      select((index + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
    }
  }
  return (
    <div
      className="search"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) clear();
      }}
    >
      <Icon name="search" />
      <input
        ref={input}
        type="search"
        aria-label="Search workspaces"
        placeholder="Search workspaces"
        value={query}
        onChange={(e) => set(e.target.value)}
        onKeyDown={key}
      />
      {!query && <kbd>Ctrl K</kbd>}
      {term && term === query.trim() && (
        <div className="popover results">
          {!resource.data ? (
            <Waiting resource={resource} />
          ) : results.length ? (
            results.map((w, i) => (
              <Link
                key={w.id}
                to={workspaceUrl(w.id)}
                className={i === index ? "selected" : ""}
                onClick={clear}
              >
                <Mark small item={w} />
                {w.name}
              </Link>
            ))
          ) : (
            <p>No matching workspaces</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function Shell() {
  const user = useSelector((s) => s.session.user);
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [create, showCreate] = useState(false);
  const [drawer, open] = useState(false);
  const [compact, collapse] = useState(false);
  const [profile, showProfile] = useState(false);
  const profileBox = useRef(null);
  const favs = useResource("workspaces/favs");
  const count = useResource("nots/unread/count");
  const unread = count.data?.unread || 0;
  // Selecting a task should leave the project list at its current scroll position.
  const screen = pathname.split("/").slice(0, 4).join("/");
  const previous = useRef(screen);
  useEffect(() => {
    open(false);
    showProfile(false);
    if (previous.current === screen) return;
    previous.current = screen;
    window.scrollTo(0, 0);
    favs.reload();
    count.reload();
  }, [screen, favs.reload, count.reload]);
  useEffect(() => {
    function key(e) {
      if (e.key === "Escape") {
        open(false);
        showProfile(false);
      }
    }
    function outside(e) {
      if (!profileBox.current?.contains(e.target)) showProfile(false);
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  const link = (path, icon, label, badge) => (
    <NavLink end to={path} title={label} onClick={() => open(false)}>
      <Icon name={icon} size={19} />
      <span>{label}</span>
      {badge > 0 && <b className="count">{badge}</b>}
    </NavLink>
  );
  const context = {
    user,
    refreshFavorites: favs.reload,
    refreshCount: count.reload,
    newWorkspace: () => showCreate(true),
  };
  return (
    <div className={"shell" + (drawer ? " is-open" : "") + (compact ? " compact" : "")}>
      {drawer && <button className="scrim" onClick={() => open(false)} aria-label="Close menu" />}
      <aside className="rail">
        <div className="rail-top between">
          <Brand to="/home" />
          <button
            className="icon-btn desktop"
            aria-label="Toggle sidebar"
            onClick={() => collapse(!compact)}
          >
            <Icon name="panels" />
          </button>
          <button
            className="icon-btn mobile"
            aria-label="Close sidebar"
            onClick={() => open(false)}
          >
            <Icon name="close" />
          </button>
        </div>
        <nav className="side-links" aria-label="Sidebar">
          {link("/home", "home", "Home")}
          {link("/inbox", "inbox", "Inbox", unread)}
          {link("/notes", "note", "My notes")}
          <div className="section-label">
            Workspaces
            <button
              className="icon-btn"
              title="New workspace"
              aria-label="Create from sidebar"
              onClick={() => {
                open(false);
                showCreate(true);
              }}
            >
              <Icon name="plus" size={16} />
            </button>
          </div>
          {link("/workspaces/user", "grid", "My workspaces")}
          {link("/workspaces/all", "compass", "Explore")}
          {link("/workspaces/favs", "star", "Favorites")}
          {!!favs.data?.allWorkspaces.length && (
            <>
              <div className="section-label">Pinned favorites</div>
              {favs.data.allWorkspaces.map((w) => (
                <NavLink
                  key={w.id}
                  title={w.name}
                  to={workspaceUrl(w.id)}
                  onClick={() => open(false)}
                >
                  <Mark item={w} small />
                  <span>{w.name}</span>
                </NavLink>
              ))}
            </>
          )}
        </nav>
        <div ref={profileBox} className="profile">
          {profile && (
            <div className="popover profile-pop">
              <strong>{user.email}</strong>
              <Link to={"/users/" + user.id}>My profile</Link>
              <Link to="/">About Swift</Link>
              <button
                onClick={async () => {
                  await dispatch(logout());
                  navigate("/");
                }}
              >
                <Icon name="exit" />
                Log out
              </button>
            </div>
          )}
          <button
            aria-label="Account menu"
            aria-expanded={profile}
            onClick={() => showProfile(!profile)}
          >
            <Avatar user={user} />
            <span>
              <strong>{displayName(user)}</strong>
              <small>@{user.username}</small>
            </span>
            <Icon name="more" />
          </button>
        </div>
      </aside>
      <div className="canvas">
        <header className="topbar">
          <button
            className="icon-btn mobile"
            aria-label="Open navigation"
            onClick={() => open(true)}
          >
            <Icon name="menu" size={22} />
          </button>
          <Search />
          <div className="top-actions">
            <Link
              to="/inbox"
              aria-label={unread + " unread notifications"}
              className={"icon-btn bell" + (unread ? " dot" : "")}
            >
              <Icon name="bell" size={20} />
            </Link>
            <button
              className="btn primary"
              onClick={context.newWorkspace}
              aria-label="New workspace"
            >
              <Icon name="plus" />
              <span>New workspace</span>
            </button>
          </div>
        </header>
        <main className="content">
          <Outlet context={context} />
        </main>
      </div>
      {create && <CreateWorkspace close={() => showCreate(false)} />}
    </div>
  );
}
