import { useCallback, useEffect, useState } from "react";

export async function api(path, method = "GET", payload, signal) {
  const res = await fetch("/api/" + path, {
    method,
    signal,
    headers: payload ? { "Content-Type": "application/json" } : {},
    body: payload ? JSON.stringify(payload) : undefined,
  });
  if (!res.headers.get("content-type")?.includes("application/json"))
    throw new Error("Swift could not reach the server. Try again.");
  const result = await res.json();
  if (!res.ok || result.errors)
    throw new Error(
      [result.errors].flat().filter(Boolean).join(" ") || "This request could not be completed."
    );
  return result;
}

// Keep the current screen visible during a refresh, but never show a previous route's data.
export function useResource(path) {
  const [state, setState] = useState({});
  const [version, bump] = useState(0);
  const reload = useCallback(() => bump((i) => i + 1), []);
  const set = useCallback((data) => setState({ path, data }), [path]);
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    api(path, "GET", null, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) set(data);
      })
      .catch((error) => {
        if (!controller.signal.aborted) setState({ path, error: error.message });
      });
    return () => controller.abort();
  }, [path, version, set]);
  return { ...(state.path === path ? state : {}), set, reload };
}

export function useAction() {
  const [error, fail] = useState("");
  const [busy, wait] = useState(false);
  async function run(work) {
    if (busy) return;
    wait(true);
    fail("");
    try {
      await work();
    } catch (err) {
      fail(err.message);
    } finally {
      wait(false);
    }
  }
  return { error, busy, run };
}

export function dateLabel(value, year = false) {
  if (!value) return "No date";
  const d = new Date(value);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: year || d.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
  });
}
export const displayName = (user) =>
  [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username;
export const workspaceUrl = (id) => "/workspaces/" + id;
export const taskUrl = (item) =>
  workspaceUrl(item.project.workspace_id) +
  "/" +
  item.project.id +
  "/" +
  (item.task_id ? item.task_id + "/" + item.id : item.id);
