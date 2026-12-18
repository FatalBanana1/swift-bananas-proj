import { useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { api, displayName } from "../../../api";
import { Avatar, Icon, Confirm, DialogForm } from "../../../UI";

export default function Members({ team, access, reload }) {
  const { user, refreshFavorites } = useOutletContext();
  const { workspaceId } = useParams();
  const navigate = useNavigate();
  const [selected, select] = useState(null);
  const [removing, remove] = useState(null);
  const owner = access === "Owner";
  const last = (m) =>
    m.access === "Owner" && team.filter((x) => x.access === "Owner" && x.approval).length === 1;
  const self = (m) => m.user.id === user.id;
  const canChange = (m) => owner && !self(m) && !last(m);
  async function update({ role }) {
    await api("memberships/" + selected.id, "PUT", {
      id: selected.id,
      access: role,
      approval: true,
      favorite: selected.favorite,
    });
    reload();
  }
  async function leave() {
    await api("memberships/" + removing.id, "DELETE", {
      member_id: removing.id,
      workspace_id: workspaceId,
      approval: true,
    });
    refreshFavorites();
    if (self(removing)) navigate("/workspaces/user");
    else reload();
  }
  return (
    <section className="panel padded members">
      <h2>
        <Icon name="people" />
        Members <span className="count">{team.length}</span>
      </h2>
      {team.map((m) => (
        <div className="member-row" key={m.id}>
          <Avatar user={m.user} />
          <div className="cut">
            <strong>
              {displayName(m.user)}
              {self(m) ? " (you)" : ""}
            </strong>
            <small>@{m.user.username}</small>
          </div>
          {canChange(m) ? (
            <button className="btn" onClick={() => select(m)}>
              {m.approval ? m.access : "Review"}
              <Icon name="down" size={14} />
            </button>
          ) : (
            <small>{m.approval ? m.access : "Pending"}</small>
          )}
          {(canChange(m) || (self(m) && !last(m))) && (
            <button
              className="icon-btn"
              title={self(m) ? "Leave workspace" : "Remove member"}
              aria-label={self(m) ? "Leave workspace" : "Remove member"}
              onClick={() => remove(m)}
            >
              <Icon name={self(m) ? "exit" : "close"} />
            </button>
          )}
        </div>
      ))}
      {selected && (
        <DialogForm
          title={selected.approval ? "Edit member" : "Review request"}
          close={() => select(null)}
          submit={update}
          button={selected.approval ? "Save changes" : "Approve"}
        >
          <p>
            {displayName(selected.user)} · @{selected.user.username}
          </p>
          <label>
            Access
            <select name="role" defaultValue={selected.access}>
              <option>View</option>
              <option>Edit</option>
              <option>Owner</option>
            </select>
          </label>
        </DialogForm>
      )}
      {removing && (
        <Confirm
          title={self(removing) ? "Leave workspace?" : "Remove " + removing.user.username + "?"}
          button={self(removing) ? "Leave" : "Remove"}
          close={() => remove(null)}
          submit={leave}
        >
          Removing a member can permanently delete their private projects, tasks and subtasks in
          this workspace.
        </Confirm>
      )}
    </section>
  );
}
