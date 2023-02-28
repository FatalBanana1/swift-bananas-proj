import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useHistory } from "react-router-dom";
import Loading from "../../Loading";
import {
	actionResetAllWorkspaces,
	thunkReadAllWorkspaces,
} from "../../../store/allWorkspaces";
import pin1 from "../../../assets/pin1.png";
import pin2 from "../../../assets/pin2.png";

export default function UserWorkspaceIndex() {
	let dispatch = useDispatch();
	const history = useHistory();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [errors, setErrors] = useState([]);
	const [show, setShow] = useState(false);

	useEffect(() => {
		function handleScroll() {
			if (window.scrollY > 60) {
				setShow(true);
			} else {
				setShow(false);
			}
		}
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	//selectors
	const user = useSelector((state) => state.session.user);
	const allWorkspaces = useSelector((state) => state.workspaces);

	// loaded
	if (allWorkspaces && user) {
		const workspaces = Object.values(allWorkspaces);

		// console.log(`USERS workspace=>>WK>>>>`, workspaces);
		// console.log(`USERS workspace=>>>USER>>>`, user);

		//return
		return (
			<div>
				<div className="mtop-10 my-wk spacebetween row">
					<NavLink to="#">{`Find Workspaces (${workspaces.length})`}</NavLink>
					{/* <NavLink
						className="rem05 back"
						to="#"
					>{`(back to top)`}</NavLink> */}
					<NavLink className="rem05 back" to="#">
						{show > 0 ? (
							<img
								src={user.avatar}
								className="member-icon"
							></img>
						) : null}
					</NavLink>
				</div>
				<div className="user-wk-ct">
					{workspaces.length > 0 &&
						workspaces.map((el) => (
							<div
								key={el.id}
								className="mtop-10 col justifycenter user-wk bk-black"
							>
								<NavLink
									to={`/workspaces/${el.id}`}
									className="row spacebetween"
								>
									<div className="rem1 user-wk-name">{`${el.name}`}</div>
									<div className="row">
										<div className="rem1 row">
											{el.team && el.team.length > 5
												? el.team
														.slice(0, 5)
														.map((member) => (
															<img
																key={member.id}
																className="icon-sandwich"
																src={
																	member.user
																		.avatar
																}
															></img>
														))
												: el.team && el.team.length > 0
												? el.team.map((member) => (
														<img
															key={member.id}
															className="icon-sandwich"
															src={
																member.user
																	.avatar
															}
														></img>
												  ))
												: null}
										</div>
										<div className="rem07 mtop5 mleft5">{` (${el.team.length})`}</div>
									</div>
								</NavLink>

								<NavLink
									to={`/workspaces/${el.id}`}
									className="mtop5 rem07 about"
								>{`About: ${el.about}`}</NavLink>

								<div className="row aligncenter spacebetween mtop5">
									<div className="rem05">{`Created ${new Date(
										el.created_at
									)
										.toUTCString()
										.slice(0, 16)}`}</div>

									{el.public ? (
										<div className="public">
											Public
										</div>
									) : (
										<div className="public thinbordergreen">Private</div>
									)}
								</div>

								<div className="row spacebetween aligncenter">
									<div className="mtop5 rem07 row aligncenter">
										<img
											src={el.creator.avatar}
											className="member-icon mleft5"
										></img>
										<div className="rem05">Created by</div>
										<div className="rem05 mleft5">
											{el.creator.username}
										</div>
									</div>
									{/* <div className="mtop5 rem07 mleft5">{`${PLACEHOLDER}`}</div> */}

									{el.access === "not a member" ? (
										<div className="mtop5 rem07 mleft5 public">{`Join Workspace`}</div>
									) : (
										<div className="mtop5 rem07 mleft5 public">{`You have ${el.access} access`}</div>
									)}

									<div className="mtop5 rem07 mleft5 row">
										<div className="rem05 textcenter underline">{`tag`}</div>
										<div className="rem05 textcenter mleft5">{`${el.category}+`}</div>
									</div>
								</div>
							</div>
						))}

					<div className="mbottom"></div>
				</div>
			</div>
		);
	} else return <Loading />;
}
