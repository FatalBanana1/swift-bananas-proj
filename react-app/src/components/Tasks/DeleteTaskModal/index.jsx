import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import {
	thunkDeleteTask,
	thunkReadUserProjects,
} from "../../../store/projects";

export default function DeleteTask({ task, access, isOpen, onClose }) {
	let dispatch = useDispatch();

	const { workspaceId, projectId } = useParams();
	//states

	//selectors
	const user = useSelector((state) => state.session.user);

	if (!isOpen) {
		return null;
	}

	// loaded
	if (user && task) {
		//submit handler
		const submitHandler = (e) => {
			e.preventDefault();
			if (access === "Owner" || task.creator.id === user.id) {
				access = "Owner";
				let payload = {
					...task,
					project_id: projectId,
					access,
				};
				dispatch(thunkDeleteTask(payload))
					.then(() =>
						dispatch(thunkReadUserProjects(Number(projectId)))
					)
					.then(() => onClose());
			}
		};
		//outside
		const cancelClick = () => {
			onClose();
		};

		// console.log(`create workspace comp PUBS=======`, prPublic);
		// console.log(`create workspace comp PUBS=======`, errors);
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
						<h1>Delete Task</h1>
						<form
							onSubmit={submitHandler}
							className="col modalfont"
						>
							<div className="col mtop10">
								<div className="row spacebetween modal-div-width">
									This action will result in deleting all
									details of this TASK as well as all
									associated subtasks!
								</div>
							</div>

							<div className="col submit-modal">
								<button
									type="submit"
									className="button-modal-small modalfont"
									onClick={submitHandler}
								>
									Are you sure?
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
