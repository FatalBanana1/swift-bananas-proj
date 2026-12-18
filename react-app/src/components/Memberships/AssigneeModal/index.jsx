import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loading from "../../Loading";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import "../Memberships.css";
import {
	thunkCreateTask,
	thunkReadUserProjects,
	thunkUpdateSUBtask,
	thunkUpdateTask,
} from "../../../store/projects";
import flower1 from "../../../assets/flower11.png";

export default function AssigneeModal({ isOpen, onClose, task }) {
	let dispatch = useDispatch();

	const { workspaceId, projectId } = useParams();
	//states
	const [errors, setErrors] = useState({});
	const [title, setTitle] = useState("");
	const [value, setValue] = useState("");
	const [isOpenDelete, setIsOpenDelete] = useState(false);
	const [priority, setPriority] = useState("");
	const [showAbout, setShowAbout] = useState(false);
	const [showTitle, setShowTitle] = useState(false);
	//selectors
	const user = useSelector((state) => state.session.user);
	const projects = useSelector((state) => state.projects);
	const project = projects[projectId];

	if (!isOpen) {
		return null;
	}

	//submit handler
	const submitHandler = (member, e = null) => {
		if (e) {
			e.preventDefault();
		}

		let curr = "";
		if (task && task.assignee) {
			curr = task.assignee.id;
		}

		if (member.user.id !== curr) {
			let id = member.user.id;
			let payload = {
				...task,
				assignee: { id },
				project_id: projectId,
				access: "Owner",
			};
			if (task.task_id) {
				dispatch(thunkUpdateSUBtask(payload)).then(() => {
					setValue("");
					dispatch(thunkReadUserProjects(Number(projectId)));
				});
			}
			if (!task.task_id) {
				dispatch(thunkUpdateTask(payload)).then(() => {
					setValue("");
					dispatch(thunkReadUserProjects(Number(projectId)));
				});
			}
		}
	};

	//submit empty
	const submitEmpty = (e) => {
		e.preventDefault();
		if (task && !task.assignee) {
			return;
		} else {
			let id = null;
			let payload = {
				...task,
				project_id: projectId,
				assignee: { id },
				access: "Owner",
			};
			if (task.task_id) {
				dispatch(thunkUpdateSUBtask(payload)).then(() => {
					setValue("");
					dispatch(thunkReadUserProjects(Number(projectId)));
				});
			}
			if (!task.task_id) {
				dispatch(thunkUpdateTask(payload)).then(() => {
					setValue("");
					dispatch(thunkReadUserProjects(Number(projectId)));
				});
			}
		}
	};

	// loaded
	if (user && project) {
		//------------------------

		//outside
		const cancelClick = () => {
			onClose();
			setErrors({});
			setValue("");
		};

		//------------------------

		let filtered = project.team.filter((el) => el.approval);
		// let filtered2 = filtered.sort(
		// 	(a, b) => a.user.username - b.user.username
		// );

		if (!task.public || !project.public) {
			filtered = project.team.filter((el) => el.user.id === user.id);
		}

		if (value) {
			filtered = project.team.filter(
				(el) =>
					el.approval &&
					(el.user.username.toLowerCase().includes(value) ||
						el.user.first_name.toLowerCase().includes(value) ||
						el.user.last_name.toLowerCase().includes(value))
			);
		}

		// console.log(`assignee modal===11====`, filtered);
		// console.log(`assignee modal===22====`, filtered2);

		//------------------------

		//return
		return (
			<OutsideClick onOutsideClick={cancelClick}>
				<div className="assignee-modal halfmodalfont default">
					{/* <div className=" pointer" onClick={cancelClick}>
						X
					</div> */}

					{/* <h2 className="lipurple1">{`Task > `}</h2> */}
					<h3 className="lipurple1">{`Edit Assignee`}</h3>
					<div className="lipurple1">
						<div
							className="remove-assignee pointer"
							onClick={submitEmpty}
						>
							Remove Assignee
						</div>
						<input
							value={value}
							placeholder="Search Members"
							className="assignee-search modalfont"
							onChange={(e) => setValue(e.target.value)}
						></input>
					</div>

					{filtered.length > 0
						? filtered.map((member) => (
								<div
									key={member.id}
									className="col assignee-ct"
									onClick={() => submitHandler(member)}
								>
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
										<div className="smallmodalfont ligray">
											Name
										</div>
										<div className="mediummodalfont">{`${member.user.first_name} ${member.user.last_name}`}</div>
									</div>
								</div>
						  ))
						: null}

					<div className="margin-top"></div>
				</div>
			</OutsideClick>
		);
	} else return null;
}

// note:
// set all deleted memberships with assigned tasks + subtasks >> NULL
