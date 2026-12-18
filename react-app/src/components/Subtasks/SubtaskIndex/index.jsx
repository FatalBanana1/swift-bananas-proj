import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import flower2 from "../../../assets/flower11.png";
import check1 from "../../../assets/check7.png";
import {
	thunkUpdateProject,
	thunkUpdateSUBtask,
} from "../../../store/projects";
import ReadSubtask from "../ReadSubtaskModal";
import "../Subtasks.css";

export default function SubtaskIndex({ task, subtask, i, j }) {
	let dispatch = useDispatch();
	const { workspaceId, projectId } = useParams();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const [value, setValue] = useState("");
	const [showAbout, setShowAbout] = useState(false);
	const [about, setAbout] = useState("");
	const [title, setTitle] = useState("");
	const [showTitle, setShowTitle] = useState(false);
	const [publics, setPublics] = useState(true);
	const [isOpenDelete, setIsOpenDelete] = useState(false);
	const [isTask, setIsTask] = useState(false);

	//selectors
	const user = useSelector((state) => state.session.user);
	const projects = useSelector((state) => state.projects);
	const project = projects[projectId];
	const team = project.team.reduce((a, c) => {
		a[c.id] = c;
		return a;
	}, {});
	const { complete, priority, due, status, assignee } = subtask;

	const handleModal = () => {
		setIsOpen(true);
	};
	const onClose = () => {
		setIsOpen(false);
	};

	// loaded
	if (team && user) {
		//check if creator is viewer for private tasks
		if (
			!subtask.public &&
			project.approval &&
			subtask.creator.id !== user.id
		) {
			return null;
		}

		const truncateName = (names) => {
			if (names.length > 40) {
				return `${names.substring(0, 40)}...`;
			}
			return names;
		};

		//---------------------------------------------------

		// handle project completed
		const subtaskComplete = () => {
			if (
				project.access === "Owner" ||
				(project.approval && subtask.creator.id !== user.id  && !subtask.public) ||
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
			if (project.approval && subtask.creator.id !== user.id  && !subtask.public) {
				let payload = {
					...subtask,
					public: !subtask.public,
					access: "Owner",
					project_id: projectId,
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
				(project.approval && subtask.creator.id !== user.id  && !subtask.public)
			) {
				let payload = {
					...subtask,
					priority: subtask.priority,
					access: "Owner",
					project_id: projectId,
				};
				dispatch(thunkUpdateProject(payload)).then(() => {
					setShowAbout(false);
					setShowTitle(false);
				});
			}
		};

		let pointer = "";
		let dotmodal = "dotmodal";
		let dot = "dot";
		if (project.access === "Owner" || project.access === "Edit") {
			pointer = "pointer";
			dotmodal = "dotmodal2";
			dot = "dot2";
		}

		//---------------------------------------------------

		//return
		return (
			<div className="rem08 row spacebetween project-task-width">
				<div className="title row aligncenter">
					{complete ? (
						<div
							className={`${pointer}`}
							title="Complete Subtask"
							onClick={() => subtaskComplete()}
						>
							<img className="stars" src={flower2} />
						</div>
					) : (
						<div
							// className={`mleft5 mright5 dot ${pointer}`}
							onClick={() => subtaskComplete()}
							title="Complete Subtask"
						>
							<img
								className={`${dot} ${pointer}`}
								src={check1}
								alt="checkmark"
							/>
						</div>
					)}

					<div
						className="subtask-start link2 lipurple3"
						onClick={handleModal}
						title="View Subtask"
					>{`${j + 1}. ${truncateName(subtask.title)}`}</div>
					<ReadSubtask
						subtask={subtask}
						isOpen={isOpen}
						onClose={onClose}
						i={j}
					/>
				</div>

				<div className="row status justifycenter aligncenter">
					{task.public && subtask.public ? (
						<div
							className="public"
							title="Entire team can view this subtask"
						>
							Team
						</div>
					) : (
						<div
							className="public thinbordergreen"
							title="Only you can view this subtask"
						>
							Private
						</div>
					)}
				</div>

				<div className="assignee row justifycenter aligncenter">
					{assignee ? (
						<div className="mleft5 mright5">
							<img
								className="assignee-icon"
								title={subtask.assignee.username}
								src={assignee.avatar}
								alt="assignee"
							/>
						</div>
					) : (
						<div
							className="mleft5 mright5 dotassignee"
							title="No one is currently assigned to this subtask"
						>{` `}</div>
					)}
				</div>

				<div className="priority row justifycenter aligncenter rem08">
					{priority}
				</div>

				<div className="due row justifycenter aligncenter rem08">
					{due.slice(0, 12)}
				</div>

				<div className="access row justifycenter aligncenter rem08">
					{status}
				</div>
			</div>
		);
	} else return null;
}
