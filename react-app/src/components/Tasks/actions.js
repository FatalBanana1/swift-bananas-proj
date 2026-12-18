import { api } from "../../api";

export function canEdit(project) {
  return project.approval && ["Owner", "Edit"].includes(project.access);
}

export function saveTask(project, task) {
  const path = task.task_id ? "subtasks/" : "tasks/";
  const { subtasks, ...fields } = task;
  return api(path + task.id, "PUT", {
    ...fields,
    project_id: project.id,
    access: project.access,
    assignee: task.assignee || { id: null },
  });
}

export const itemKey = (t) => (t.task_id ? "subtask-" : "task-") + t.id;

export function visibleTasks(project, user) {
  const visible = (t) => t.public || t.creator.id === user.id;
  return project.tasks.filter(visible).map((t) => ({ ...t, subtasks: t.subtasks.filter(visible) }));
}

export function projectProgress(project, user) {
  // Flask includes these counts on both project cards and detail responses.
  if (project.item_count != null || !project.tasks) return project;
  const items = visibleTasks(project, user).flatMap((t) => [t, ...t.subtasks]);
  const completed = items.filter((t) => t.complete).length;
  return {
    completed_count: completed,
    item_count: items.length,
    completion: items.length ? Math.floor((100 * completed) / items.length) : project.completion,
  };
}
