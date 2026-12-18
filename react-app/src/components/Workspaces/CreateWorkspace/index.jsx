import { useNavigate } from "react-router-dom";
import { api, workspaceUrl } from "../../../api";
import { Field, DialogForm, Visibility } from "../../../UI";

export function Category({ value }) {
  const categories =
    "General Arts Business Community Dancing Education Family Games Health Hobbies Music Pets Politics Religion Science Social Sports Support Technology Travel Writing".split(
      " "
    );
  return (
    <label>
      Category
      <select name="category" defaultValue={value || "General"}>
        {[...new Set([...categories, value].filter(Boolean))].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </label>
  );
}

export default function CreateWorkspace({ close }) {
  const navigate = useNavigate();
  async function create({ name, title, visibility, category, project }) {
    const { workspace } = await api("workspaces/", "POST", {
      name: name.trim(),
      title: title.trim(),
      category,
      public_workspace: visibility === "true",
      public_project: project === "true",
    });
    navigate(workspaceUrl(workspace.id));
  }
  return (
    <DialogForm title="New workspace" close={close} submit={create} button="Create workspace">
      <Field label="Workspace name">
        <input
          name="name"
          required
          pattern=".*\S.*"
          maxLength="40"
          placeholder="Product team"
          autoFocus
        />
      </Field>
      <div className="pair">
        <Category />
        <Visibility />
      </div>
      <Field label="First project">
        <input
          name="title"
          required
          pattern=".*\S.*"
          maxLength="40"
          placeholder="Launch checklist"
        />
      </Field>
      <label>
        Project visibility
        <select name="project">
          <option value="true">Public to the team</option>
          <option value="false">Private to me</option>
        </select>
      </label>
    </DialogForm>
  );
}
