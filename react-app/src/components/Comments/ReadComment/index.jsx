import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
	thunkCreateLike,
	thunkDeleteComment,
	thunkDeleteLike,
	thunkUpdateComment,
} from "../../../store/comments";
import Loading from "../../Loading";
import heart1 from "../../../assets/heart1.png";
import "../Comments.css";
import { thunkReadUserProjects } from "../../../store/projects";
import { thunkReadWorkspaceDetails } from "../../../store/workspaces";
import MemberModal from "../../Memberships/MemberModal";

export default function ReadComment({ comment }) {
	let dispatch = useDispatch();
	const { workspaceId, projectId } = useParams();
	//states
	const [errors, setErrors] = useState({});
	const [edited, setEdited] = useState("");
	const [showEdited, setShowEdited] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	//selectors
	const user = useSelector((state) => state.session.user);
	const projects = useSelector((state) => state.projects);
	const workspaces = useSelector((state) => state.workspaces);

	// modals
	const handleModalMember = () => {
		setIsOpen(true);
	};
	const onCloseMember = () => {
		setIsOpen(false);
	};

	// loaded
	if (user && comment) {
		let workspace;
		let project;
		if (projectId) {
			project = projects[projectId];
		} else if (workspaceId) {
			workspace = workspaces[workspaceId];
		}
		let access;
		let team;
		if (workspace) {
			access = workspace.access;
			team = workspace.team;
		}
		if (project) {
			access = project.access;
			team = project.team;
		}
		let owners = team.filter((el) => el.access === "Owner");
		let member = team.find((el) => el.user.id === comment.creator.id);

		const handleDelete = () => {
			if (access === "Owner" || comment.creator.id === user.id) {
				let payload = {
					id: comment.id,
					public: true,
					workspace_id: workspaceId,
					project_id: projectId,
					access: "Owner",
				};
				dispatch(thunkDeleteComment(payload)).then(() => {
					if (projectId) {
						dispatch(thunkReadUserProjects(projectId));
					} else {
						dispatch(thunkReadWorkspaceDetails(workspaceId));
					}
				});
				setEdited("");
				setShowEdited(false);
			}
		};

		const editClickHandler = () => {
			setEdited(comment.message.trim());
			setShowEdited(true);
		};

		const handleEdit = (e) => {
			e.preventDefault();
			setErrors({});
			let err = {};
			if (edited.length < 1 || edited.length > 250 || edited.trim() === "") {
				err.message = `Message must be between 1 and 250 characters in length`;
			}
			if (Object.keys(err).length > 0) {
				setErrors(err);
				err = {};
				return;
			}

			if (comment.message === edited) {
				setShowEdited(false);
				setEdited("");
				setErrors(err);
				return;
			}
			if (access === "Owner" || comment.creator.id === user.id) {
				let payload = {
					...comment,
					message: edited,
					public: true,
					access: "Owner",
				};
				dispatch(thunkUpdateComment(payload));
				setEdited("");
				setShowEdited(false);
			}
		};

		const handleCancelEdit = () => {
			setEdited("");
			setShowEdited(false);
		};

		const handleLike = () => {
			const like = comment.likes.find((el) => el.creator === user.id);
			if (!like && access) {
				let payload = {
					comment_id: comment.id,
					award: null,
					access: "Owner",
				};
				dispatch(thunkCreateLike(payload));
			}
			if (like && access) {
				let payload = {
					...like,
					access: "Owner",
				};
				dispatch(thunkDeleteLike(payload));
			}
		};
		let users = comment.likes.map((el) => el.username);
		// console.log(`discussion ====>>>>>-----`, users);
		// console.log(`discussion ====>>>>>-----`, member);

		//return
		return (
			<div>
				<div className="rem1 row aligncenter">
					<img
						src={comment.creator.avatar}
						className="comment-icon mleft5 msg-avatar link"
						onClick={handleModalMember}
					></img>

					<div
						onClick={handleModalMember}
						className="rem12 message-username"
					>
						{comment.creator.username}
					</div>

					<div className="winherit rem08 posted-message-date">{`Posted ${new Date(
						comment.created_at
					)
						.toUTCString()
						.slice(0, 22)}`}</div>
				</div>

				<div className="wk-message rem08">
					{showEdited ? (
						<form onSubmit={handleEdit}>
							{errors && errors.message ? (
								<div className="orange rem08 comment-error-edit">
									{errors.message}
								</div>
							) : null}
							<input
								className="inner-message editinputwidth"
								value={edited}
								onChange={(e) => {
									setErrors({});
									setEdited(e.target.value);
								}}
							></input>
						</form>
					) : (
						<div className="inner-message">{comment.message}</div>
					)}

					<div className="row spacebetween">
						<div
							className="comment-likes row aligncenter"
							onClick={handleLike}
							title={users}
						>
							<img className="stars" src={heart1} alt="likes" />
							{comment.likes && comment.likes.length > 0 && (
								<div className="mleft5">
									{comment.likes.length}
								</div>
							)}
						</div>

						{access === "Owner" ||
						comment.creator.id === user.id ? (
							<div>
								{showEdited ? (
									<div className="row">
										<div
											className="commentbuttonedit"
											onClick={handleEdit}
										>
											Submit
										</div>
										<div
											className="commentbuttondelete"
											onClick={handleCancelEdit}
										>
											Cancel
										</div>
									</div>
								) : (
									<div className="row">
										<div
											className="commentbuttonedit"
											onClick={editClickHandler}
										>
											Edit
										</div>
										<div
											className="commentbuttondelete"
											onClick={handleDelete}
										>
											Delete
										</div>
									</div>
								)}
							</div>
						) : null}
					</div>
				</div>
				<MemberModal
					isOpen={isOpen}
					access={access}
					member={member}
					owners={owners}
					onClose={onCloseMember}
				></MemberModal>
			</div>
		);
	} else return <Loading />;
}
