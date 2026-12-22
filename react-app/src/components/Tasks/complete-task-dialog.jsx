import { DialogForm } from "../../UI";

// Completing a task also completes its subtasks, so ask first when some are still open.
export function needsConfirm(task) {
  return !task.complete && !!task.subtasks?.some((s) => !s.complete);
}

export default function CompleteTaskDialog({ task, submit, close }) {
  const total = task.subtasks.length;
  const done = task.subtasks.filter((s) => s.complete).length;
  return (
    <DialogForm title="Complete this task?" button="Yes, complete all" submit={submit} close={close}>
      <p>
        <strong>{task.title}</strong>
      </p>
      <p>
        {done} of {total} {total === 1 ? "subtask" : "subtasks"} {done === 1 ? "is" : "are"} done.
        Marking this task complete will also complete the remaining {total - done}.
      </p>
    </DialogForm>
  );
}
