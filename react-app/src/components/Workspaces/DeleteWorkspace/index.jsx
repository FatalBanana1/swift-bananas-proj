import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../../Loading";
import "../../FullScreenModal/FullScreenModal.css";
import OutsideClick from "../../Extra/OutsideClick";
import { thunkDeleteWorkspace } from "../../../store/workspaces";
import { thunkReadUserWorkspaces } from "../../../store/allWorkspaces";

export default function DeleteWorkspace({ workspace, isOpen, onClose }) {
	let dispatch = useDispatch();
	const navigate = useNavigate();
	// const { workspaceId } = useParams();
	//states

	//selectors
	const user = useSelector((state) => state.session.user);

	if (!isOpen) {
		return null;
	}

	// loaded
	if (user && workspace) {
		//submit handler
		const submitHandler = (e) => {
			e.preventDefault();
			let payload = {
				workspace_id: workspace.id,
				access: workspace.access,
			};
			dispatch(thunkDeleteWorkspace(payload)).then(() => {
				if (workspace.fav) {
					dispatch(thunkReadUserWorkspaces());
				}
				onClose();
				navigate(`/workspaces/user`);
			});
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
						<h1>Delete Workspace</h1>
						<form
							onSubmit={submitHandler}
							className="col modalfont"
						>
							<div className="col mtop10">
								<div className="row spacebetween modal-div-width">
									This action will result in deleting all
									details of this workspace as well as all
									associated projects, comments, tasks, and
									subtasks!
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
