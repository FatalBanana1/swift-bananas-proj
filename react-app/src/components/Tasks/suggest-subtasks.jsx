import { useState } from "react";
import { api, useAction } from "../../api";
import { Icon, ErrorText } from "../../UI";

// Shows AI ideas for a task. Each one is saved only when the user adds it.
export default function SuggestSubtasks({ task, disabled, addSubtask }) {
  const [ideas, setIdeas] = useState([]);
  const { run, busy, error } = useAction();
  async function suggest() {
    const data = await api("tasks/" + task.id + "/suggestions", "POST", {});
    setIdeas(data.suggestions);
  }
  async function add(titles) {
    for (const title of titles) {
      await addSubtask(task, title);
      setIdeas((current) => current.filter((idea) => idea !== title));
    }
  }
  return (
    <div className="suggestions">
      <button
        type="button"
        className="btn"
        disabled={disabled || busy}
        onClick={() => run(suggest)}
      >
        <Icon name="star" size={15} />
        {busy ? "Working…" : ideas.length ? "Suggest again" : "Suggest subtasks with AI"}
      </button>
      <ErrorText error={error} />
      {ideas.map((title) => (
        <div className="between" key={title}>
          <span>{title}</span>
          <button
            type="button"
            className="text-link"
            aria-label={"Add " + title}
            disabled={disabled || busy}
            onClick={() => run(() => add([title]))}
          >
            Add
          </button>
        </div>
      ))}
      {ideas.length > 1 && (
        <button
          type="button"
          className="text-link"
          disabled={disabled || busy}
          onClick={() => run(() => add(ideas))}
        >
          Add all {ideas.length}
        </button>
      )}
    </div>
  );
}
