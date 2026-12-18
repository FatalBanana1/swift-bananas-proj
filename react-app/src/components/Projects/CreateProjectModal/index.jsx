import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loading from "../../Loading";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import "../Projects.css";
import { thunkCreateProject } from "../../../store/projects";
import { thunkReadWorkspaceDetails } from "../../../store/workspaces";

export default function CreateProject({ isOpen, onClose, access }) {
	let dispatch = useDispatch();

	const { workspaceId } = useParams();
	//states
	const [errors, setErrors] = useState({});
	const [prTitle, setPrTitle] = useState("");
	const [prPublic, setPrPublic] = useState(true);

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

		if (
			prTitle.length > 40 ||
			prTitle.length < 1 ||
			prTitle.trim() === ""
		) {
			let titleErr = `Project Title must be between 1 and 40 characters`;
			err["title"] = titleErr;
		} else if (Object.keys(err).length < 1) {
			let payload = {
				title: prTitle,
				public: prPublic,
				workspace_id: workspaceId,
			};
			if (access === "Edit") {
				payload.public = false;
			}
			dispatch(thunkCreateProject(payload))
				.then((data) => {
					if (data.errors) {
						setErrors(data.errors);
					} else {
						setPrTitle("");

						onClose();
						setErrors({});
						// navigate(
						// 	// `/workspaces/${data.project.workspace.id}`
						// 	`/workspaces/${data.project.workspace.id}/${data.project.id}`
						// );
					}
				})
				.then(() => dispatch(thunkReadWorkspaceDetails(workspaceId)));
		}
		setErrors(err);
	};
	//outside
	const cancelClick = () => {
		setPrTitle("");
		onClose();
		setErrors({});
	};

	// console.log(`create workspace comp PUBS=======`, prPublic);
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
						<h1>Create a Project</h1>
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
											Your Project's Title!
										</label>
									)}
								</div>
								<input
									type="text"
									value={prTitle}
									placeholder="My Project"
									onChange={(e) => setPrTitle(e.target.value)}
									className="modalfont"
								></input>
							</div>

							{access === "Owner" ? (
								<div className="col mtop10">
									<label className="modalfont">
										Project Access
									</label>
									<select
										className="select modalfont"
										type="dropdown"
										onChange={(e) =>
											setPrPublic(e.target.value)
										}
									>
										<option
											className="modalfont"
											value={true}
										>
											Share Project With Team in Workspace
										</option>
										<option
											className="modalfont"
											value={false}
										>
											Keep Project Private
										</option>
									</select>
								</div>
							) : (
								<div className="col mtop10">
									<label className="modalfont">
										Project Access
									</label>
									<select
										className="select modalfont"
										type="dropdown"
										onChange={(e) =>
											setPrPublic(e.target.value)
										}
										disabled
									>
										<option
											className="modalfont"
											value={true}
										>
											Private: Only Owners can create
											Public Projects
										</option>
									</select>
								</div>
							)}

							<div className="col mtop10">
								<label className="modalfont">Template</label>
								<select
									className="select modalfont"
									type="dropdown"
									// checked={isPrivate}

									// onChange={() =>
									// 	setIsPrivate(!isPrivate)
									// }
									disabled
								>
									<option
										value="dropdown"
										className="select modalfont"
									>
										{`To-do List (More coming soon!)`}
									</option>
								</select>
							</div>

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
