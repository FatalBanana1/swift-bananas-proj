import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loading from "../../Loading";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import "../Subtasks.css";
import {
	thunkCreateSubtask,
	thunkReadUserProjects,
} from "../../../store/projects";

export default function CreateSubtask({ task, isOpen, onClose }) {
	let dispatch = useDispatch();

	const { workspaceId, projectId } = useParams();
	//states
	const [errors, setErrors] = useState({});
	const [title, setTitle] = useState("");
	const [publicx, setPublicx] = useState(true);
	const [due, setDue] = useState("");
	const [priority, setPriority] = useState("");

	//selectors
	const user = useSelector((state) => state.session.user);
	if (!isOpen) {
		return null;
	}
	//submit handler
	const submitHandler = (e) => {
		setErrors({});
		let err = {};
		e.preventDefault();
		if (title.length > 40 || title.length < 1 || title.trim() === "") {
			let titleErr = `Task Title must be between 1 and 40 characters`;
			err["title"] = titleErr;
		}
		let curr = new Date();
		let date = new Date(due);
		if (date < curr) {
			let dateErr = `Due date must be set for a time in the future`;
			err["date"] = dateErr;
		}
		if (Object.keys(err).length > 0) {
			setErrors(err);
			return;
		}
		if (Object.keys(err).length < 1) {
			let publicy = publicx;
			if (!task.public) {
				publicy = false;
			}
			let payload = {
				title: title,
				public: publicy,
				project_id: projectId,
				due: due,
				task_id: task.id,
			};
			dispatch(thunkCreateSubtask(payload))
				.then((data) => {
					if (data.errors) {
						setErrors(data.errors);
					} else {
						setTitle("");
						setDue("");
						onClose();
						setErrors({});
						setPublicx(true);
					}
				})
				.then(() => dispatch(thunkReadUserProjects(Number(projectId))));
		}
		setErrors(err);
	};
	//outside
	const cancelClick = () => {
		setTitle("");
		setDue("");
		onClose();
		setErrors({});
		setPublicx(true);
	};

	// console.log(`create workspace comp PUBS=======`, publicx);
	// console.log(`create workspace comp PUBS=======`, errors);

	// loaded
	if (user) {
		//return
		return (
			<OutsideClick onOutsideClick={cancelClick}>
				<div className="project-modal small-modal-rise">
					{/* <div
						className="cancel-button-small pointer"
						onClick={cancelClick}
					>
						X
					</div> */}

					<div className="project-create-modal">
						<h1>Create a Subtask</h1>
						<div className="taskmodalfont lipurple2">{`Task > ${task.title}`}</div>
						<form
							onSubmit={submitHandler}
							className="col modalfont"
						>
							<div className="col mtop10">
								<div className="row spacebetween">
									{errors.title ? (
										<div className="small-form-errors">
											{errors.title}
										</div>
									) : (
										<label className="modalfont">
											Your Subtask's Name!
										</label>
									)}
								</div>
								<input
									type="text"
									value={title}
									placeholder="My Subtask"
									onChange={(e) => setTitle(e.target.value)}
									className="modalfont"
								></input>
							</div>

							<div className="col mtop10">
								{errors.date ? (
									<div className="small-form-errors">
										{errors.date}
									</div>
								) : (
									<label className="modalfont">
										Due Date
									</label>
								)}
								<input
									type="datetime-local"
									value={due}
									onChange={(e) => setDue(e.target.value)}
								/>
							</div>

							{task.public ? (
								<div className="col mtop10">
									<label className="modalfont">
										Subtask Access
									</label>
									<select
										className="select modalfont"
										type="dropdown"
										onChange={(e) =>
											setPublicx(e.target.value)
										}
									>
										<option
											className="modalfont"
											value={true}
										>
											Share Subtask with Team
										</option>
										<option
											className="modalfont"
											value={false}
										>
											Keep Subtask Private
										</option>
									</select>
								</div>
							) : (
								<div className="col mtop10">
									<div className="modalfont ligray">
										Note: Subtasks will be Private if Task
										is Private
									</div>
								</div>
							)}

							<div className="col submit-modal">
								<button
									type="submit"
									className="button-modal-small"
									onClick={submitHandler}
								>
									Get Started
								</button>
							</div>
						</form>
					</div>

					<div className="margin-top"></div>
				</div>
			</OutsideClick>
		);
	} else return null;
}
