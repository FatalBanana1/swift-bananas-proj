import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loading from "../../Loading";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import "../Tasks.css";
import {
	thunkCreateTask,
	thunkReadUserProjects,
	thunkUpdateProject,
	thunkUpdateTask,
} from "../../../store/projects";
import flower1 from "../../../assets/flower1.png";
import check1 from "../../../assets/check7.png";
import DeleteTask from "../DeleteTaskModal";
import AssigneeModal from "../../Memberships/AssigneeModal";

export default function ReadTask({ i, task, isOpen, onClose }) {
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
		if (title.length > 40 || title.length < 1 || title.trim() === "") {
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
	if (user && task && project) {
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
		const taskComplete = () => {
			if (
				project.access === "Owner" ||
				(project.approval && task.creator.id !== user.id) ||
				project.access === "Edit"
			) {
				let payload = {
					...task,
					complete: !task.complete,
					access: "Owner",
				};
				dispatch(thunkUpdateTask(payload)).then(() => {
					setShowAbout(false);
					setShowTitle(false);
				});
			}
		};

		// handle task public
		const taskPublic = () => {
			if (project.approval && task.creator.id !== user.id) {
				let payload = {
					...task,
					public: !task.public,
					access: "Owner",
				};
				dispatch(thunkUpdateProject(payload)).then(() => {
					setShowAbout(false);
					setShowTitle(false);
				});
			}
		};

		// handle task priority
		const taskpriority = () => {
			if (
				project.access === "Owner" ||
				project.access === "Edit" ||
				(project.approval && task.creator.id !== user.id)
			) {
				let payload = {
					...task,
					priority: task.priority,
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
					...task,
					title: title ? title : task.title,
					about: about ? about : task.about,
					access: "Owner",
				};
				if (showAbout && !showTitle && task.about === about) {
					setShowAbout(false);
					return;
				}
				if (showTitle && !showAbout && task.title === title) {
					setShowTitle(false);
					return;
				}
				dispatch(thunkUpdateTask(payload)).then(() => {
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

		// console.log(`inside read task modal=====================`, project);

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
							<h2 className="lipurple2">{`Task > `}</h2>
							{project.access === "Owner" ||
							project.access === "Edit" ||
							(project.approval &&
								task.creator.id !== user.id) ? (
								<div
									className="deletemodalbutton orange pointer"
									onClick={handleModalDelete}
								>
									Delete
									<DeleteTask
										task={task}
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
								task.creator.id !== user.id)) ? (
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
									className={`name rem15 ${edit}`}
									onClick={() => {
										setTitle(task.title.trim());
										setShowTitle(true);
									}}
								>{`${task.title}`}</div>
								{task.completion === 100 ? (
									<div className="rem08 green">{`${task.completion}%`}</div>
								) : (
									<div className="rem08 gray">{`${task.completion}%`}</div>
								)}
							</div>
						)}

						{/* <ReadSubtask
							task={task}
							isOpen={isTask}
							onClose={onClose}
						/> */}

						<div className="modalbottom15 progress-bar modal-bar row">
							{task.completion === 100 && task.complete ? (
								<div
									className="progress-full-modal halfmodalfont mleft10 expand"
									style={{
										width: `${task.completion}%`,
									}}
								>
									{task.completion}%
								</div>
							) : task.completion === 0 ? (
								<div
									className="progress-none halfmodalfont mleft10"
									style={{
										width: `${100}%`,
									}}
								>
									{task.completion}%
								</div>
							) : (
								<div
									style={{
										width: `${task.completion}%`,
										height: "100%",
									}}
								>
									<div className="progress-modal mleft10 expand">
										{task.completion}%
									</div>
								</div>
							)}
						</div>

						<div className="row-app spacebetween">
							<div className="row modalbottom15 modalspace">
								<div className="alignself modalaccess">
									Access
								</div>
								{task.public ? (
									<div
										className="modal-public"
										title="Entire team can view this task"
									>
										Team
									</div>
								) : (
									<div
										className="modal-private"
										title="Only you can view this task"
									>
										Private
									</div>
								)}
							</div>

							<div>
								{task.complete ? (
									<div onClick={taskComplete}>
										<img
											className={`modalstars mrightt ${pointer}`}
											src={flower1}
											title="Complete Task"
										/>
									</div>
								) : (
									<div
										onClick={taskComplete}
										title="Complete Task"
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
							{task.assignee ? (
								<div
									className={`row mleft5 mright5 ${pointer}`}
								>
									<img
										className="assignee-icon modalicon"
										src={task.assignee.avatar}
										alt="person assigned task"
										title={task.assignee.username}
										onClick={handleModalAssignee}
									/>
									<div className="mleft5">
										<div className="col modalmargintop">
											<div className="smallmodalfont ligray">
												Username
											</div>
											<div
												className={`mediummodalfont ${pointer}`}
											>{`${task.assignee.username}`}</div>
										</div>
										<div className="col modalmargintop">
											<div className="smallmodalfont ligray">
												Name
											</div>
											<div
												className={`mediummodalfont ${pointer}`}
											>{`${task.assignee.first_name} ${task.assignee.last_name}`}</div>
										</div>
									</div>
								</div>
							) : (
								<div
									className={`mleft5 mright5 ${pointer} ${noassignee}`}
									title="No one is currently assigned to this task"
									onClick={handleModalAssignee}
								>
									{` `}
								</div>
							)}
						</div>
						<AssigneeModal
							access={project.access}
							task={task}
							isOpen={showAssignees}
							onClose={onCloseAssignee}
						/>

						<div className="row modalbottom15">
							<div className="modalunderline">Priority</div>
							<div className="mleft5">{task.priority}</div>
						</div>

						<div className="row modalbottom15">
							<div className="modalunderline">Due</div>
							<div className="mleft5">
								{task.due.slice(0, 12)}
							</div>
						</div>

						<div className="row modalbottom15">
							<div className="modalunderline">Status</div>
							<div className="mleft5">{task.status}</div>
						</div>

						{/* subtasks begin */}
					</div>

					{/* <div className="margin-top"></div> */}
				</div>
			</OutsideClick>
		);
	} else return null;
}
