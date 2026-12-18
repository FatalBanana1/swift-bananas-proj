import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import Loading from "../../Loading";
import {
	actionResetALLWorkspaces,
	thunkReadAllWorkspaces,
} from "../../../store/allWorkspaces";

export default function AllWorkspaceIndex() {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [show, setShow] = useState(false);
	const [page, setPage] = useState(1);
	const [total, setTotal] = useState(1);

	//selectors
	const user = useSelector((state) => state.session.user);
	const allWorkspaces = useSelector((state) => state.allWorkspaces.all);

	//effects
	useEffect(() => {
		// function handleScroll() {
		// 	if (window.scrollY > 60) {
		// 		setShow(true);
		// 	} else {
		// 		setShow(false);
		// 	}
		// }
		// window.addEventListener("scroll", handleScroll);

		dispatch(thunkReadAllWorkspaces(page)).then((data) => {
			setPage(data.page);
			setTotal(data.total);
			setIsLoaded(true);
		});

		return () => {
			actionResetALLWorkspaces();
			// window.removeEventListener("scroll", handleScroll);
		};
	}, [dispatch, user]);
	const workspaces = Object.values(allWorkspaces);

	const handlePage = (num) => {
		//return
		dispatch(thunkReadAllWorkspaces(num)).then((data) => {
			setPage(data.page);
			setTotal(data.total);
			setIsLoaded(true);
		});
	};

	// loaded
	if (workspaces && user && isLoaded) {
		let pages = [];
		for (let i = 1; i <= Math.ceil(total / 10); i++) {
			pages.push(i);
		}

		// console.log(`USERS workspace=>>WK>>>>`, workspaces);
		// console.log(`USERS workspace=>>>total>>>`, total, page, pages);

		//------------------------------------------------------------

		//return
		return (
			<div className="user-page-width default">
				<div className="mtop-10 my-wk spacebetween row">
					<div>{`Explore Workspaces (${total})`}</div>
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
								className="mtop-10 col justifycenter user-wk"
							>
								<NavLink
									to={`/workspaces/${el.id}`}
									className="row spacebetween"
								>
									<div className="rem1 user-wk-name">{`${el.name}`}</div>
									<div className="row">
										<div className="rem1 row">
											{el.public &&
											el.team &&
											el.team.length > 5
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
												: el.public &&
												  el.team &&
												  el.team.length > 0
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
										{el.public && (
											<div className="rem07 mtop5 mleft5">{` (${el.team_count})`}</div>
										)}
									</div>
								</NavLink>

								{el.public ? (
									<NavLink
										to={`/workspaces/${el.id}`}
										className="mtop5 rem07 about"
									>{`About: ${
										el.about ? el.about : "N/A"
									}`}</NavLink>
								) : (
									<NavLink
										to={`/workspaces/${el.id}`}
										className="mtop5 rem07 about mtop10 ligray"
									>{` (This is a Private Workspace) `}</NavLink>
								)}

								<div className="row aligncenter spacebetween mtop5">
									<div className="rem05">{`Created ${new Date(
										el.created_at
									)
										.toUTCString()
										.slice(0, 16)}`}</div>

									{el.public ? (
										<div className="public">Public</div>
									) : (
										<div className="public thinbordergreen">
											Private
										</div>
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

									{!el.access ? (
										<div className="mtop5 rem07 mleft5 public">{`Join Workspace`}</div>
									) : (
										<div className="mtop5 rem07 mleft5 public thinbordergreen">{`You have ${el.access} access`}</div>
									)}

									<div className="mtop5 rem07 mleft5 row">
										<div className="rem05 textcenter underline">{`tag`}</div>
										<div className="rem05 textcenter mleft5">{`${el.category}+`}</div>
									</div>
								</div>
							</div>
						))}

					<div className="row spacearound page-width default rem08">
						{total > 10
							? pages.map((el) => (
									<div key={el}>
										{page === el ? (
											<div
												className="lipurple1 main-page-hover default"
												title="You are on this page"
											>{`${el}`}</div>
										) : (
											<NavLink
												to="#"
												onClick={() => handlePage(el)}
												className="ligray page-hover"
												title={`Go to page ${el}`}
											>{`${el}`}</NavLink>
										)}
									</div>
							  ))
							: null}
					</div>

					<div className="mbottom"></div>
				</div>
			</div>
		);
	} else return <Loading />;
}
