import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useHistory, useParams } from "react-router-dom";
import {
	actionResetWorkspaces,
	thunkReadUserWorkspaces,
	thunkReadWorkspaceDetails,
} from "../../../store/workspaces";
import Loading from "../../Loading";
import "../Workspace.css";
import pin1 from "../../../assets/pin1.png";
import pin2 from "../../../assets/pin2.png";
import heart from "../../../assets/heart1.png";
import CommentsIndex from "../../Comments/CommentsIndex";

export default function WorkspaceDetails() {
	let dispatch = useDispatch();
	const history = useHistory();
	const params = useParams();
	const { workspaceId } = params;
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [showComments, setShowComments] = useState(false);

	//effects
	useEffect(() => {
		dispatch(thunkReadWorkspaceDetails(Number(params.workspaceId)))
			.then(async (res) => {
				const data = await res;
				if (data.errors) {
					history.push(`/home`);
				}
			})
			.then(() => setIsLoaded(true));
		//return
		return () => actionResetWorkspaces();
	}, [workspaceId]);

	//selectors
	const user = useSelector((state) => state.session.user);
	const workspaces = useSelector((state) => state.workspaces);
	let workspace = workspaces[workspaceId];

	// loaded
	if (isLoaded && user && workspace) {
		const team = Object.values(workspace.team);
		let projects;
		if (workspace.projects && workspace.projects.length > 0) {
			projects = Object.values(workspace.projects).sort(
				(a, b) => b.pinned - a.pinned
			);
		}

		// console.log(`inside work WSPACE!!!!++++++++++++`, workspaces);

		//return
		return (
			<div className="workspace-deets">
				<div className="mtop-10 header-ct">
					<div className="row aligncenter spacebetween">
						<div className="row aligncenter">
							<div className="name textcenter">
								{workspace.name}
							</div>
							<div className="row justifycenter aligncenter">
								{workspace.public ? (
									<div className="public textcenter">
										Public Workspace
									</div>
								) : (
									<div className="public textcenter thinbordergreen">
										Private Workspace
									</div>
								)}
								{workspace.fav === true ? (
									<div to={`#`} className="mleft5 mright5">
										<img
											className="stars"
											src={heart}
											alt="heart"
										/>
									</div>
								) : (
									<NavLink
										to={`#`}
										className="mleft5 mright5 dot"
									>
										.
									</NavLink>
								)}
							</div>
						</div>

						<div className="pointer">Delete</div>
					</div>
				</div>

				{/* <div className="stretch">List</div> */}

				<div className="row box-project spacearound mtop15 mbottom10 bk-black">
					<div
						className={`members-title link ${
							showComments ? "none" : "highlight"
						}`}
						onClick={() => setShowComments(false)}
					>
						Workspace
					</div>
					<div
						className={`members-title link ${
							showComments ? "highlight" : "none"
						}`}
						onClick={() => setShowComments(true)}
					>
						{`Comments (${workspace.comments_count})`}
					</div>
				</div>

				{showComments ? (
					<div className="comments-width">
						<CommentsIndex
							workspaceId={workspaceId}
							projectId={null}
						/>
					</div>
				) : (
					<div className="mtop-10">
						<div className="bk-black">
							<div className="members-title">About</div>
							<div className="rem07 about-text">
								{workspace.about}
							</div>
						</div>

						<div className="mtop-10">
							<div className="members-ct bk-black">
								<div className="members-title highlight pbottom10 mbottom15">
									Projects
								</div>

								{projects && projects.length > 0
									? projects.map((el, i) => (
											<div
												key={el.id}
												className="rem08 row spacebetween mtop15 paddinglr5 project-task-width pbottom10"
											>
												<div className="row aligncenter wk-projects-name">
													<NavLink
														to={`/workspaces/${workspaceId}/${el.id}`}
													>{`${i + 1}. ${
														el.title
													}`}</NavLink>
												</div>

												<div className="row spacebetween aligncenter wk-projects">
													<div className="progress-bar">
														<div
															className="progress mleft10"
															style={{
																width: `${el.completion}%`,
															}}
														>
															{el.completion}%
														</div>
													</div>
													{el.public ? (
														<div className="public">
															Public
														</div>
													) : (
														<div className="public thinbordergreen">
															Private
														</div>
													)}

													{el.pinned ? (
														<NavLink
															to={`#`}
															className="mleft5 mright5"
														>
															<img
																className="stars"
																src={pin1}
															/>
														</NavLink>
													) : (
														<NavLink
															to={`#`}
															className="mleft5 mright5 dot"
														>
															.
														</NavLink>
													)}
												</div>
											</div>
									  ))
									: null}

								<div className="link rem08 create-wk button">
									+ Create a Project
								</div>
							</div>
						</div>
					</div>
				)}

				{team && team.length ? (
					<div className="members-ct mtop-10 w100 bk-black">
						<div className="members-title row">
							<div className="rem12">{`Members`}</div>
							<div>{`(${workspace.team.length})`}</div>
						</div>
						<div className="members">
							{team.length > 0 &&
								team.map((member) => (
									<NavLink
										// to={`/users/${member.id}`}
										to={`#`}
										className=" mtop5 member row aligncenter thinbordergreen"
										key={member.id}
									>
										<img
											src={member.user.avatar}
											className="member-icon"
										></img>
										<div className="member-name rem07">
											{member.user.username}
										</div>
									</NavLink>
								))}
						</div>
					</div>
				) : null}

				<div className="mtop-10"></div>

				<div className="margin-top"></div>
			</div>
		);
	} else return <Loading />;
}

/* <button type="submit" onClick={handleSubmit}>
	Submit
</button> */
