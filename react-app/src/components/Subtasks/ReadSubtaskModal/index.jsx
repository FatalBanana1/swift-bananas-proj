import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loading from "../../Loading";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import "../Subtasks.css";
import {
	thunkCreateTask,
	thunkReadUserProjects,
	thunkUpdateProject,
	thunkUpdateSUBtask,
} from "../../../store/projects";
import flower1 from "../../../assets/flower11.png";
import check1 from "../../../assets/check7.png";
import DeleteSUBtask from "../DeleteSubtaskModal";
import AssigneeModal from "../../Memberships/AssigneeModal";

export default function ReadSubtask({ i, subtask, isOpen, onClose }) {
	let dispatch = useDispatch();

	const { workspaceId, projectId } = useParams();
	//states
	const [errors, setErrors] = useState({});
	const [title, setTitle] = useState("");
	const [about, setAbout] = useState("");
	const [publicx, setPublicx] = useState(true);
	const [due, setDue] = useState("");
	const [isOpenDelete, setIsOpenDelete] = useState(false);
	const [priority, setPriority] = useState("");
	const [showAbout, setShowAbout] = useState(false);
	const [showTitle, setShowTitle] = useState(false);
	const [showAssignees, setShowAssignees] = useState(false);

	//selectors
	const user = useSelector((state) => state.session.user);
	const projects = useSelector((state) => state.projects);
	const project = projects[projectId];
	if (!isOpen) {
		return null;
	}
	//submit handler
	const submitHandler = (e) => {
		e.preventDefault();
		setErrors({});
		let err = {};
		if (title.length > 40 || title.length < 1) {
			let titleErr = `Task Title must be between 1 and 40 characters`;
			err["title"] = titleErr;
		} else if (Object.keys(err).length < 1) {
			let payload = {
				title: title,
				public: publicx,
				project_id: projectId,
				due: due,
			};
			dispatch(thunkCreateTask(payload))
				.then((data) => {
					if (data.errors) {
						setErrors(data.errors);
					} else {
						setTitle("");
						setDue("");
						onClose();
						setErrors({});
					}
				})
				.then(() => dispatch(thunkReadUserProjects(Number(projectId))));
		}
		setErrors(err);
	};

	// console.log(`create workspace comp PUBS=======`, publicx);
	// console.log(`create workspace comp PUBS=======`, errors);

	// loaded
	if (user && subtask && project) {
		//------------------------

		const handleModalDelete = () => {
			setIsOpenDelete(true);
		};
		const onCloseDelete = () => {
			setIsOpenDelete(false);
		};

		//outside
		const cancelClick = () => {
			setTitle("");
			setDue("");
			onClose();
			setErrors({});
			onCloseDelete();
		};

		const handleModalAssignee = () => {
			if (project.access === "Owner" || project.access === "Edit") {
				setShowAssignees(true);
			}
		};
		const onCloseAssignee = () => {
			setShowAssignees(false);
		};

		//------------------------
		// handle project completed
		const subtaskComplete = () => {
			if (
				project.access === "Owner" ||
				(project.approval && subtask.creator.id !== user.id) ||
				project.access === "Edit"
			) {
				let payload = {
					...subtask,
					complete: !subtask.complete,
					access: "Owner",
					project_id: projectId,
				};
				dispatch(thunkUpdateSUBtask(payload)).then(() => {
					setShowAbout(false);
					setShowTitle(false);
				});
			}
		};

		// handle task public
		const subtaskPublic = () => {
			if (project.approval && subtask.creator.id !== user.id) {
				let payload = {
					...subtask,
					public: !subtask.public,
					access: "Owner",
				};
				dispatch(thunkUpdateProject(payload)).then(() => {
					setShowAbout(false);
					setShowTitle(false);
				});
			}
		};

		// handle task priority
		const subtaskpriority = () => {
			if (
				project.access === "Owner" ||
				project.access === "Edit" ||
				(project.approval && subtask.creator.id !== user.id)
			) {
				let payload = {
					...subtask,
					priority: subtask.priority,
					access: "Owner",
				};
				dispatch(thunkUpdateProject(payload)).then(() => {
					setShowAbout(false);
					setShowTitle(false);
				});
			}
		};

		//------------------------

		const editHandler = (e) => {
			e.preventDefault();
			setErrors({});
			let err = {};
			if (showAbout && (about.length < 1 || about.length > 255 || about.trim() === "")) {
				err.about = `About must be between 1 and 255 characters in length`;
			}
			if (showTitle && (title.length < 1 || title.length > 40 || title.trim() === "")) {
				err.title = `Title must be between 1 and 40 characters in length`;
			}
			// console.log(`errors in projects====1111====>>>>`, err);
			if (Object.keys(err).length > 0) {
				setErrors(err);
				err = {};
				return;
			}
			if (Object.keys(err).length < 1) {
				let payload = {
					...subtask,
					title: title ? title : subtask.title,
					about: about ? about : subtask.about,
					project_id: projectId,
					access: "Owner",
				};
				if (showAbout && !showTitle && subtask.about === about) {
					setShowAbout(false);
					return;
				}
				if (showTitle && !showAbout && subtask.title === title) {
					setShowTitle(false);
					return;
				}
				dispatch(thunkUpdateSUBtask(payload)).then(() => {
					setShowAbout(false);
					setShowTitle(false);
				});
			}
		};

		let pointer = "";
		let dotmodal = "dotmodal";
		let edit = "edit";
		let dot2 = "";
		let noassignee = "noassignee";
		if (project.access === "Owner" || project.access === "Edit") {
			pointer = "pointer";
			dotmodal = "dotmodal2";
			edit = "edit2";
			dot2 = "dot2";
			noassignee = "noassignee2";
		}

		//------------------------

		//return
		return (
			<OutsideClick onOutsideClick={cancelClick}>
				<div className="task-modal small-modal-rise halfmodalfont default">
					{/* <div
					className="cancel-button-small pointer"
					onClick={cancelClick}
				>
					X
				</div> */}

					<div className="task-read-modal halfmodalfont">
						<div className="row spacebetween">
							<h2 className="lipurple1">{`Task > Subtask > `}</h2>
							{project.access === "Owner" ||
							project.access === "Edit" ||
							(project.approval &&
								subtask.creator.id !== user.id) ? (
								<div
									className="deletemodalbutton orange pointer"
									onClick={handleModalDelete}
								>
									Delete
									<DeleteSUBtask
										subtask={subtask}
										access={project.access}
										isOpen={isOpenDelete}
										onClose={onCloseDelete}
									/>
								</div>
							) : null}
						</div>

						{showTitle &&
						(project.access === "Owner" ||
							project.access === "Edit" ||
							(project.approval &&
								subtask.creator.id !== user.id)) ? (
							<form
								className="name textcenter rem15 row aligncenter mleft5 mbottom15 mtop5"
								onSubmit={editHandler}
							>
								<input
									className="rem09 input-name"
									value={title}
									placeholder="Enter Project Name"
									onChange={(e) => setTitle(e.target.value)}
								/>
								<div
									type="submit"
									onClick={editHandler}
									className="public mleft5 mright5"
								>
									Save
								</div>
								{errors.title ? (
									<div className="orange rem07">
										{errors.title}
									</div>
								) : null}
							</form>
						) : (
							<div className="row mbottom15 mtop5">
								<div
									className={`name rem15 ${edit} lipurple3`}
									onClick={() => {
										setTitle(subtask.title.trim());
										setShowTitle(true);
									}}
								>
									{`${i + 1}. ${subtask.title}`}
								</div>
							</div>
						)}

						<div className="row spacebetween">
							<div className="row modalbottom15 modalspace">
								<div className="alignself submodalaccess">
									Access
								</div>
								{subtask.public ? (
									<div
										className="modal-public"
										title="Entire team can view this subtask"
									>
										Team
									</div>
								) : (
									<div
										className="modal-private"
										title="Only you can view this subtask"
									>
										Private
									</div>
								)}
							</div>

							<div>
								{subtask.complete ? (
									<div
										onClick={subtaskComplete}
										title="Complete Subtask"
									>
										<img
											className={`modalstars mrightt ${pointer}`}
											src={flower1}
										/>
									</div>
								) : (
									<div
										// className={`${dotmodal} mrightt ${pointer}`}
										onClick={subtaskComplete}
										title="Complete Subtask"
									>
										<img
											className={`${dotmodal} mrightt ${pointer}`}
											src={check1}
											alt="checkmark"
										/>
									</div>
								)}
							</div>
						</div>

						<div className="row modalbottom15">
							<div className="alignself modalunderline">
								Assignee
							</div>
							{subtask.assignee ? (
								<div
									className={`row mleft5 mright5 ${pointer}`}
								>
									<img
										className="assignee-icon modalicon"
										src={subtask.assignee.avatar}
										alt="person assigned task"
										title={subtask.assignee.username}
										onClick={handleModalAssignee}
									/>
									<div className="mleft5">
										<div className="col modalmargintop">
											<div className="smallmodalfont ligray">
												Username
											</div>
											<div
												className={`mediummodalfont ${pointer}`}
											>{`${subtask.assignee.username}`}</div>
										</div>
										<div className="col modalmargintop">
											<div className="smallmodalfont ligray">
												Name
											</div>
											<div
												className={`mediummodalfont ${pointer}`}
											>{`${subtask.assignee.first_name} ${subtask.assignee.last_name}`}</div>
										</div>
									</div>
								</div>
							) : (
								<div
									className={`mleft5 mright5 ${pointer} ${noassignee}`}
									title="No one is currently assigned to this subtask"
									onClick={handleModalAssignee}
								>
									{` `}
								</div>
							)}
						</div>
						<AssigneeModal
							access={project.access}
							task={subtask}
							isOpen={showAssignees}
							onClose={onCloseAssignee}
						/>

						<div className="row modalbottom15">
							<div className="modalunderline">Priority</div>
							<div className="mleft5">{subtask.priority}</div>
						</div>

						<div className="row modalbottom15">
							<div className="modalunderline">Due</div>
							<div className="mleft5">
								{subtask.due.slice(0, 12)}
							</div>
						</div>

						<div className="row modalbottom15">
							<div className="modalunderline">Status</div>
							<div className="mleft5">{subtask.status}</div>
						</div>

						{/* subtasks begin */}
					</div>

					{/* <div className="margin-top"></div> */}
				</div>
			</OutsideClick>
		);
	} else return null;
}
