import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import "../Projects.css";
import { thunkDeleteProject } from "../../../store/projects";

export default function DeleteProject({ project, isOpen, onClose }) {
	let dispatch = useDispatch();
	const navigate = useNavigate();
	const { workspaceId } = useParams();
	//states

	//selectors
	const user = useSelector((state) => state.session.user);

	if (!isOpen) {
		return null;
	}

	// console.log(`create workspace comp PUBS=======`, prPublic);
	// console.log(`create workspace comp PUBS=======`, errors);

	// loaded
	if (user && project) {
		//submit handler
		const submitHandler = (e) => {
			e.preventDefault();
			let payload = {
				project_id: project.id,
			};
			dispatch(thunkDeleteProject(payload)).then((data) => {
				onClose();
				navigate(`/workspaces/${workspaceId}/`);
			});
		};
		//outside
		const cancelClick = () => {
			onClose();
		};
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
						<h1>Delete Project</h1>
						<form
							onSubmit={submitHandler}
							className="col modalfont"
						>
							<div className="col mtop10">
								<div className="row spacebetween modal-div-width">
									This action will result in deleting all
									details of this project as well as all
									associated comments, tasks, and subtasks!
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
