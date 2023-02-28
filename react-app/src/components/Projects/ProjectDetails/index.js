import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useHistory, useParams } from "react-router-dom";
import {
	actionResetProjects,
	thunkReadUserProjects,
} from "../../../store/projects";
import Loading from "../../Loading";
import flower1 from "../../../assets/flower1.png";
import flower2 from "../../../assets/flower11.png";
import pin1 from "../../../assets/pin1.png";
import banana from "../../../assets/suuper-b.png";
import "../Projects.css";
import CommentsIndex from "../../Comments/CommentsIndex";

export default function ProjectDetails() {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [errors, setErrors] = useState([]);
	const [confetti, setConfetti] = useState([]);
	const { workspaceId, projectId } = useParams();
	const [isFocused, setIsFocused] = useState(false);
	const [showComments, setShowComments] = useState(false);
	const [value, setValue] = useState("");

	//effects
	useEffect(() => {
		dispatch(thunkReadUserProjects(Number(workspaceId)))
			.then(() => setIsLoaded(true))
			.catch(async (res) => {
				const data = await res;
				if (data.errors) {
					setErrors(data.errors);
				}
				// history.push("/notfound");
			});
		//return
		return () => actionResetProjects();
	}, []);
	useEffect(() => {
		const confettiTimeout = setTimeout(() => {
			setConfetti([]);
		}, 3000);

		return () => {
			clearTimeout(confettiTimeout);
		};
	}, [confetti]);

	//selectors
	const user = useSelector((state) => state.session.user);
	const allProjects = useSelector((state) => state.projects);
	const projects = Object.values(allProjects);
	const project = allProjects[projectId];

	//handlers
	const handleFocus = () => {
		setIsFocused(true);
	};
	const handleBlur = () => {
		setIsFocused(false);
	};
	const handleKeyDown = (event) => {
		if (event.key === "Enter") {
			handleSubmit(event);
		}
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		setValue("");
	};

	// loaded
	if (isLoaded && user && project) {
		const randomConfettiStyle = () => {
			const size = Math.floor(Math.random() * 15) + 5;
			const left = Math.floor(Math.random() * window.innerWidth) - 15;
			const animationDelay = Math.floor(Math.random() * 500) + 500;
			return {
				width: `${size}px`,
				height: `${size}px`,
				left: `${left}px`,
				animationDelay: `${animationDelay}ms`,
			};
		};

		const handleClickCheckTask = () => {
			const newConfetti = [];
			for (let i = 0; i < 50; i++) {
				newConfetti.push(
					<div
						className="confetti"
						key={i}
						style={randomConfettiStyle()}
					/>
				);
			}
			setConfetti([...confetti, ...newConfetti]);
		};

		let team = project.team;
		let messages = project.messages;
		let tasks = project.tasks.sort((a, b) => b.pinned - a.pinned);
		const truncateNameTASK = (names) => {
			if (names.length > 35) {
				return `${names.substring(0, 35)}...`;
			}
			return names;
		};
		const truncateName = (names) => {
			if (names.length > 40) {
				return `${names.substring(0, 40)}...`;
			}
			return names;
		};

		// console.log(`inside proj details TASKS >>>>>`, project);

		//return
		return (
			<div className="project-deets">
				<div className="mtop-10 header-ct">
					<div className="row aligncenter spacebetween ">
						<div className="row aligncenter">
							<div className="name textcenter rem15">
								{project.title}
								{confetti}
							</div>
							<div className="row justifycenter aligncenter">
								{project.public ? (
									<div className="public textcenter">
										Public Project
									</div>
								) : (
									<div className="public textcenter thingreenborder">
										Private Project
									</div>
								)}
								{project.pinned ? (
									<NavLink
										to={`#`}
										className="mleft5 mright5"
									>
										<img className="stars" src={pin1} />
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

						<div className="orange pointer">Delete</div>
					</div>
				</div>

				<div className="row box-project spacearound mtop15 mbottom10 bk-black">
					<div
						className={`members-title link ${
							showComments ? "none" : "highlight"
						}`}
						onClick={() => setShowComments(false)}
					>
						Project
					</div>

					<div
						className={`members-title link ${
							showComments ? "highlight" : "none"
						}`}
						onClick={() => setShowComments(true)}
					>
						{`Comments (${project.comments_count})`}
					</div>

					<div className="members-title link hidden">List</div>

					<div className="members-title link hidden">Board</div>

					<NavLink
						className="members-title link"
						to={`/workspaces/${project.workspace.id}`}
					>
						Workspace
					</NavLink>

					{/* <div
						className={`members-title link ${
							showComments ? "none" : "highlight"
						}`}
						onClick={() => setShowComments(false)}
					>
						Workspace
					</div> */}
				</div>

				{showComments ? (
					<div className="comments-width">
						<CommentsIndex
							workspaceId={null}
							projectId={projectId}
						/>
					</div>
				) : (
					<div>
						{" "}
						<div className="mtop-10">
							<div className="box-project bk-black">
								<div className="members-title rem12 underline-white">
									About
								</div>
								<div className="rem08 about-text">
									{project.about}
								</div>
							</div>
						</div>
						{/* tasks------------------------------- */}
						<div className="mtop-10 mbottom15">
							<div className="box-project bk-black">
								<div
									className={`members-title link ${
										showComments ? "none" : "highlight"
									}`}
									onClick={() => setShowComments(false)}
								>
									<div className="project-t rem12 row spacebetween">
										<div className="title row">
											<div>Tasks</div>
											<div className="rem15 plus mleft15">
												+
											</div>
										</div>
										<div className="status">Access</div>
										<div className="assignee">Assignee</div>
										<div className="priority">Priority</div>
										<div className="due">Due</div>
										<div className="access">Status</div>
									</div>
								</div>

								{tasks && tasks.length > 0
									? tasks.map((el, i) => (
											<div
												key={el.id}
												className="first-task"
											>
												<div className="rem1 row spacebetween project-task-width">
													<div className="title row aligncenter spacebetween">
														<div className="row aligncenter">
															{el.complete ? (
																<NavLink
																	to={`#`}
																	className="mleft5 mright5"
																>
																	<img
																		className="stars"
																		src={
																			flower1
																		}
																	/>
																</NavLink>
															) : (
																<NavLink
																	to={`/workspaces/${workspaceId}/${projectId}`}
																	className="mleft5 mright5 dot"
																	onClick={
																		handleClickCheckTask
																	}
																>
																	.
																</NavLink>
															)}
															<NavLink
																className="title-task"
																to={`/workspaces/${workspaceId}/${projectId}`}
															>{`${
																i + 1
															}. ${truncateNameTASK(
																el.title
															)}`}</NavLink>
														</div>

														<div className="progress-bar">
															{el.completion ===
															100 ? (
																<div
																	className="progress-full mleft10"
																	style={{
																		width: `${el.completion}%`,
																	}}
																>
																	{
																		el.completion
																	}
																	%
																</div>
															) : (
																<div
																	className="progress mleft10"
																	style={{
																		width: `${el.completion}%`,
																	}}
																>
																	{
																		el.completion
																	}
																	%
																</div>
															)}
														</div>
													</div>

													<div className="row status justifycenter aligncenter">
														{el.public ? (
															<div className="public">
																Public
															</div>
														) : (
															<div className="public thinbordergreen">
																Private
															</div>
														)}
													</div>

													<div className="assignee row justifycenter aligncenter">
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
																className="mleft5 mright5 dotassignee"
															>
																.
															</NavLink>
														)}
													</div>

													<div className="priority row justifycenter aligncenter rem08">
														{el.priority}
													</div>

													<div className="due row justifycenter aligncenter rem08">
														{el.due.slice(0, 12)}
													</div>

													<div className="access row justifycenter aligncenter rem08">
														{el.status}
													</div>
												</div>

												<div className="subtasks">
													<div className="subtasks-ct">
														{el.subtasks &&
														el.subtasks.length
															? el.subtasks.map(
																	(la, j) => (
																		<div
																			key={
																				la.id
																			}
																			className="col rem1 subtask link2"
																		>
																			<div className="rem1 row spacebetween project-task-width">
																				<div className="title row aligncenter">
																					{la.complete ? (
																						<NavLink
																							to={`#`}
																							className="mleft5 mright5"
																						>
																							<img
																								className="stars"
																								src={
																									flower2
																								}
																							/>
																						</NavLink>
																					) : (
																						<NavLink
																							to={`#`}
																							className="mleft5 mright5 dot"
																							onClick={
																								handleClickCheckTask
																							}
																						>
																							.
																						</NavLink>
																					)}

																					<NavLink
																						to={`/workspaces/${workspaceId}/${projectId}`}
																						className="mleft15 link2"
																					>{`${
																						i +
																						1
																					}-${
																						j +
																						1
																					}. ${truncateName(
																						la.title
																					)}`}</NavLink>
																				</div>

																				<div className="row status justifycenter aligncenter">
																					{la.public ? (
																						<div className="public">
																							Public
																						</div>
																					) : (
																						<div className="public thinbordergeen">
																							Private
																						</div>
																					)}
																				</div>

																				<div className="assignee row justifycenter aligncenter">
																					{la.pinned ? (
																						<NavLink
																							to={`#`}
																							className="mleft5 mright5"
																						>
																							<img
																								className="stars"
																								src={
																									pin1
																								}
																							/>
																						</NavLink>
																					) : (
																						<NavLink
																							to={`#`}
																							className="mleft5 mright5 dotassignee"
																						>
																							.
																						</NavLink>
																					)}
																				</div>

																				<div className="priority row justifycenter aligncenter rem08">
																					{
																						la.priority
																					}
																				</div>

																				<div className="due row justifycenter aligncenter rem08">
																					{la.due.slice(
																						0,
																						12
																					)}
																				</div>

																				<div className="access row justifycenter aligncenter rem08">
																					{
																						la.status
																					}
																				</div>
																			</div>
																		</div>
																	)
															  )
															: null}
													</div>
												</div>
											</div>
									  ))
									: null}

								<div className="link rem08 create-wk button">
									+ Create a Task
								</div>
							</div>
						</div>
					</div>
				)}

				{team && team.length ? (
					<div className="box-project mtop-10 w100 bk-black">
						<div className="members-title row underline-white">
							<div className="row">
								<div className="rem15">{`Members`}</div>
								<div className="rem15 plus mleft5">+</div>
							</div>
							<div className="rem1">{`(${team.length})`}</div>
						</div>
						<div className="members ">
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
										<div className="member-name rem08">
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
