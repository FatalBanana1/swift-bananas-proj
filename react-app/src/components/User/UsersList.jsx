import { Link, useParams, useOutletContext } from "react-router-dom";
import { useResource, displayName } from "../../api";
import { Avatar, Waiting } from "../../UI";

export default function People() {
  const { userId } = useParams();
  const { user } = useOutletContext();
  const resource = useResource("users/" + (userId || ""));
  if (!resource.data) return <Waiting resource={resource} />;
  const selected = resource.data;
  return userId ? (
    <div className="panel person padded">
      <Avatar user={selected} />
      <h1>{displayName(selected)}</h1>
      <p>@{selected.username}</p>
      {selected.id === user.id && <p>{selected.email}</p>}
      <p>{selected.about}</p>
      <Link className="text-link" to="/users">
        View people
      </Link>
    </div>
  ) : (
    <>
      <div className="page-head">
        <h1>People</h1>
      </div>
      <div className="tiles">
        {selected.users.map((u) => (
          <Link className="panel person padded inline" key={u.id} to={"/users/" + u.id}>
            <Avatar user={u} />
            <strong>{displayName(u)}</strong>
          </Link>
        ))}
      </div>
    </>
  );
}
