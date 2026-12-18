import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useAction } from "./api";
import bird from "./assets/bird-2.png";

const paths = {
  home: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  panels: "M4 3.5h16q1 0 1 1v15q0 1-1 1H4q-1 0-1-1v-15q0-1 1-1M9 4v16",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  check: "m5 12 4.5 4.5L19 7",
  task: "M21 11v1a9 9 0 1 1-5-8M8 11l4 4 9-10",
  star: "m12 2 3.1 6.4 7 1-5 4.9 1.1 7-6.2-3.2-6.2 3.2 1.1-7-5-4.9 7-1z",
  inbox: "M2 14 5.5 4h13L22 14v6H2zm0 0h6l1.5 3h5l1.5-3h6",
  note: "M4 3h16v12l-6 6H4zM14 21v-6h6M8 8h8m-8 4h4",
  compass: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M16 8l-2.5 5.5L8 16l2.5-5.5z",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5",
  bell: "M5 10a7 7 0 1 1 14 0q0 5 2 7H3q2-2 2-7M10 20q2 2 4 0",
  plus: "M5 12h14m-7-7v14",
  close: "M6 6l12 12M6 18 18 6",
  right: "m9 6 6 6-6 6",
  down: "m6 9 6 6 6-6",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  calendar: "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18",
  edit: "M14 5 19 10M4 20l5-1L21 7l-4-4L5 15z",
  menu: "M3 5h18M3 12h18M3 19h18",
  trash: "M3 6h18m-16 0 1 15h12l1-15M9 6V3h6v3m-5 4v7m4-7v7",
  exit: "M10 4H4v16h6M9 12h12m-5-5 5 5-5 5",
  sort: "M4 7h16M4 12h11M4 17h6",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3",
  folder: "M3 5h7l2 3h9v12H3z",
  people:
    "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4q5 3 0 6M18 14q4 1 4 6",
  pin: "m15 3 6 6-3 1-4 5v4l-9-9h4l5-4zM9 15l-6 6",
  comment: "M21 11c0 5-4 9-9 9a10 10 0 0 1-5-1l-5 2 2-5a9 9 0 1 1 17-5Z",
  more: "M5 12h.1M12 12h.1M19 12h.1",
  layers: "m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
};
export function Icon({ name, size = 18, filled = false }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={name === "more" ? 3.5 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Brand({ to = "/" }) {
  return (
    <Link className="brand" to={to}>
      <img src={bird} alt="" />
      Swift
    </Link>
  );
}
export function Mark({ item, small = false }) {
  const icons = [
    "paper-plane",
    "mountain-sun",
    "bolt",
    "feather",
    "seedling",
    "shapes",
    "gem",
    "palette",
  ];
  const index = item.id % icons.length;
  return (
    <span className={"mark tone" + index + (small ? " small" : "")}>
      <i aria-hidden="true" className={"fa-solid fa-" + icons[index]} />
    </span>
  );
}
export function Avatar({ user }) {
  return <img className="avatar" src={user.avatar} alt="" title={user.username} />;
}
export function RequiredMark() {
  return (
    <span className="required-mark" aria-hidden="true">
      *
    </span>
  );
}

// The control's native validation rule also controls its visible marker.
export function Field({ label, children }) {
  return (
    <label>
      <span>
        {label}
        {children.props.required && <RequiredMark />}
      </span>
      {children}
    </label>
  );
}

export function ErrorText({ error }) {
  return error ? (
    <p role="alert" className="error">
      {error}
    </p>
  ) : null;
}
export function Waiting({ resource }) {
  return resource?.error ? (
    <div className="empty">
      <ErrorText error={resource.error} />
      <button className="btn" onClick={resource.reload}>
        Retry
      </button>
    </div>
  ) : (
    <div className="spinner" role="status" aria-label="Loading" />
  );
}
export function Pages({ total, size, page, change }) {
  const pages = Math.ceil(total / size);
  if (pages < 2) return null;
  return (
    <nav className="pagination" aria-label="Pages">
      <button className="btn" disabled={page <= 1} onClick={() => change(page - 1)}>
        Previous
      </button>
      Page {page} of {pages}
      <button className="btn" disabled={page >= pages} onClick={() => change(page + 1)}>
        Next
      </button>
    </nav>
  );
}
export function Dialog({ title, children, close, wide = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={wide ? "wide" : ""}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog-body">
        <div className="between">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function DialogForm({
  title,
  submit,
  close,
  children,
  button = "Save changes",
  danger = false,
  wide = false,
}) {
  const { run, error, busy } = useAction();
  return (
    <Dialog title={title} close={close} wide={wide}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(e.currentTarget));
          run(async () => {
            await submit(data);
            close();
          });
        }}
      >
        {children}
        <ErrorText error={error} />
        <div className="actions">
          <button className="btn" type="button" onClick={close}>
            Cancel
          </button>
          <button className={"btn " + (danger ? "danger" : "primary")} disabled={busy}>
            {busy ? "Working…" : button}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
export function Confirm({ title, submit, close, children, button = "Delete" }) {
  return (
    <DialogForm title={title} submit={submit} close={close} button={button} danger>
      <p>{children || "This action cannot be undone."}</p>
    </DialogForm>
  );
}
export function Visibility({ label = "Visibility", value = true }) {
  return (
    <label>
      {label}
      <select name="visibility" defaultValue={String(value)}>
        <option value="true">Public</option>
        <option value="false">Private</option>
      </select>
    </label>
  );
}
