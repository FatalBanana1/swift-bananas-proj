import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import "../Memberships.css";
import {
	thunkCreateTask,
	thunkReadUserProjects,
} from "../../../store/projects";
import flower1 from "../../../assets/flower11.png";
import {
	thunkDeleteMembership,
	thunkUpdateMembership,
} from "../../../store/workspaces";
import { thunkReadUserWorkspaces } from "../../../store/allWorkspaces";

export default function MemberModal({
	access,
	member,
	isOpen,
	onClose,
	owners,
}) {
	let dispatch = useDispatch();
	const navigate = useNavigate();
	const { workspaceId, projectId } = useParams();
	//states
	const [errors, setErrors] = useState({});
	const [name, setName] = useState("");
	const [sure, setSure] = useState(false);
	const [accessUser, setAccessUser] = useState("");

	//selectors
	const user = useSelector((state) => state.session.user);
	const workspaces = useSelector((state) => state.workspaces);
	const workspace = workspaces[workspaceId];
	const projects = useSelector((state) => state.projects);
	const project = projects[projectId];

	if (!isOpen) {
		return null;
	}
	//submit handler
	const submitHandler = (e) => {
		e.preventDefault();
		if (
			access === "Owner" &&
			(member.access !== accessUser || !member.approval)
		) {
			let payload = {
				id: member.id,
				workspace_id: workspaceId,
				member_id: member.id,
				approval: true,
				access: accessUser,
				favorite: member.favorite,
			};
			dispatch(thunkUpdateMembership(payload)).then(() => {
				if (projectId) {
					dispatch(thunkReadUserProjects(projectId));
				}
			});
			// setShowAccess(false);
		}
	};

	//outside
	const cancelClick = () => {
		// setName("");
		onClose();
		setSure(false);
		setErrors({});
	};
	//access change
	const handleAccess = (e) => {
		setAccessUser(e.target.value);
	};

	// console.log(`members modal =======`, member);
	// console.log(`CURR members modal =======`, access);
	// console.log(`create workspace comp PUBS=======`, workspace);

	// loaded
	if (user && member && (project || workspace)) {
		const deleteMembership = (e) => {
			e.preventDefault();
			if (access === "Owner") {
				let payload = {
					workspace_id: workspaceId,
					member_id: member.id,
					approval: true,
				};
				dispatch(thunkDeleteMembership(payload)).then(() => {
					if (projectId) {
						dispatch(thunkReadUserProjects(projectId));
					}
				});
			}
		};
		const leaveMembership = (e) => {
			e.preventDefault();
			if (access) {
				let payload = {
					workspace_id: workspaceId,
					member_id: member.id,
					approval: true,
				};
				dispatch(thunkDeleteMembership(payload)).then(() => {
					if (projectId) {
						navigate(`/workspaces/${workspaceId}`);
					}
					if (!projectId && member.favorite) {
						dispatch(thunkReadUserWorkspaces());
					}
				});
			}
		};

		if (!accessUser) {
			setAccessUser(member.access);
		}

		//return
		return (
			<OutsideClick onOutsideClick={cancelClick}>
				<div className="memberminimodal small-modal-rise default">
					{/* <div
						className="cancel-button-small pointer"
						onClick={cancelClick}
					>
						X
					</div> */}

					<div className="">
						<img
							src={member.user.avatar}
							className="membermodalicon"
							alt="member"
						></img>

						<div className="col modalmargintop">
							<div className="smallmodalfont ligray">
								Username
							</div>
							<div className="mediummodalfont">{`${member.user.username}`}</div>
						</div>

						<div className="col modalmargintop">
							<div className="smallmodalfont ligray">Name</div>
							<div className="mediummodalfont">{`${member.user.first_name} ${member.user.last_name}`}</div>
						</div>

						<div className="col modalmargintop">
							<div className="smallmodalfont ligray">Status</div>
							<div className="mediummodalfont">{`${member.user.status}`}</div>
						</div>

						<div className="col modalmargintop">
							<div className="smallmodalfont ligray">About</div>
							<div className="mediummodalfont">{`${member.user.about}`}</div>
						</div>

						<div className="col modalmargintop">
							<div className="smallmodalfont ligray">
								Current Workspace Access
							</div>
							<div className="mediummodalfont">{`${member.access}`}</div>
						</div>

						<div className="col modalmargintop">
							<div className="smallmodalfont ligray">Joined</div>
							<div className="mediummodalfont">{`${member.created_at.slice(
								0,
								16
							)}`}</div>
						</div>

						{(access === "Owner" &&
							workspace &&
							member.user.id !== user.id) ||
						(access === "Owner" &&
							project &&
							member.user.id !== user.id) ? (
							<div className="col modalfont owneronly">
								<div className="col">
									<div className="smallmodalfont orange">
										{`Current Access (Owner Only)`}
									</div>
									<select
										className="mtop5"
										value={accessUser}
										onChange={handleAccess}
									>
										<option value="View">View</option>
										<option value="Edit">Edit</option>
										<option value="Owner">Owner</option>
										<option value="Delete">Delete</option>
									</select>
								</div>

								<div className="col modalmargintop">
									<div className="smallmodalfont orange">
										{`Approval (Owner Only)`}
									</div>
									<div className="mediummodalfont">{`${
										member.approval ? "Approved" : "Pending"
									}`}</div>
								</div>

								<div className="col modalmargintop">
									<div className="smallmodalfont orange">
										{`Remove (Owner Only)`}
									</div>
									<div className="modalfont">
										Remove Member action can not be
										reversed.
									</div>
								</div>

								<div className="col submit-modal">
									{accessUser !== "Delete" ? (
										<button
											type="submit"
											className="button-modal-small modalmargintop"
											onClick={submitHandler}
										>
											Edit Member Access
										</button>
									) : !sure ? (
										<button
											type="submit"
											className="red-modal-button modalmargintop"
											onClick={() => setSure(true)}
										>
											Remove Member
										</button>
									) : sure &&
									  member.access === "Owner" &&
									  owners.length < 2 ? (
										<button
											type="submit"
											className="button-modal-small modalmargintop"
											id="nono"
										>
											Last Owner can not leave until
											someone else is promoted!
										</button>
									) : (
										<button
											type="submit"
											className="button-modal-small modalmargintop"
											onClick={deleteMembership}
										>
											Are you sure?
										</button>
									)}
								</div>
							</div>
						) : member.user.id === user.id ? (
							<div className="col modalfont owneronly">
								<div className="col modalmargintop">
									<div className="smallmodalfont orange">
										{`Leave`}
									</div>
									<div className="modalfont">
										Leave action can not be reversed.
									</div>
								</div>

								<div className="col submit-modal">
									{!sure ? (
										<button
											type="submit"
											className="red-modal-button modalmargintop"
											onClick={() => setSure(true)}
										>
											Leave Workspace
										</button>
									) : sure &&
									  member.access === "Owner" &&
									  owners.length < 2 ? (
										<button
											type="submit"
											className="button-modal-small modalmargintop"
											id="nono"
										>
											Last Owner can not leave until
											someone else is promoted!
										</button>
									) : (
										<button
											type="submit"
											className="button-modal-small modalmargintop"
											onClick={leaveMembership}
										>
											Are you sure?
										</button>
									)}
								</div>
							</div>
						) : null}
					</div>
				</div>
			</OutsideClick>
		);
	} else return null;
}
