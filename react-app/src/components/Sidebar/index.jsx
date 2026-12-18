import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useParams } from "react-router-dom";
import Loading from "../Loading";
import "./Sidebar.css";
import pin2 from "../../assets/pin2.png";
import pin1 from "../../assets/pin1.png";
import CreateWorkspace from "../Workspaces/CreateWorkspace";
import house from "../../assets/house1.png";
import tie from "../../assets/tie1.png";
import plane1 from "../../assets/plane1.png";
import plane2 from "../../assets/plane2.png";
import plane3 from "../../assets/plane3.png";
import penguin from "../../assets/penguin1.png";
import pinwheel from "../../assets/pinwheel2.png";
import gem from "../../assets/gem1.png";
import heart from "../../assets/heart1.png";
import {
	actionResetALLWorkspaces,
	thunkReadUserWorkspaces,
} from "../../store/allWorkspaces";
import { thunkNotifCount } from "../../store/notifications";

export default function Sidebar() {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const [errors, setErrors] = useState([]);

	//selectors
	const user = useSelector((state) => state.session.user);
	const allWorkspaces = useSelector((state) => state.allWorkspaces.fav);
	const myWorkspaces = useSelector((state) => state.workspaces);
	const count = useSelector((state) => state.nots.unread);

	//effects
	useEffect(() => {
		// let page = 1
		dispatch(thunkReadUserWorkspaces())
			.then(() => dispatch(thunkNotifCount()))
			.then(() => setIsLoaded(true))
			.catch(async (res) => {
				const data = await res;
				if (data.errors) {
					setErrors(data.errors);
				}
			});
		//return
		return () => {
			actionResetALLWorkspaces();
		};
	}, [dispatch, user]);

	// loaded
	if (isLoaded && user && allWorkspaces) {
		let workspaces = Object.values(allWorkspaces).reverse();
		let notworkspaces = [];
		let temp = "";
		if (temp === user.id) {
			notworkspaces = Object.values(myWorkspaces).reverse();
		}
		temp = user.id;

		const truncateName = (names) => {
			if (names.length > 20) {
				return `${names.substring(0, 20)}...`;
			}
			return names;
		};

		// modals
		const handleModal = () => {
			setIsOpen(true);
		};
		const onClose = () => {
			setIsOpen(false);
		};

		//-------------------------------------------------------------------
		let hidden = "hidden";
		if (count > 1) {
			hidden = "";
		}

		// console.log(`front ----count notifs=======`, count);

		//return
		return (
			<div className="sidebar col">
				<div className="workspaces-side col bk-black">
					<NavLink
						to={`/home`}
						className="mtop-10 link side-top row paddinglr5 aligncenter"
					>
						<img className="link icon" src={house} />
						<div className="link rem08 mleft5">Home</div>
					</NavLink>

					{/* <NavLink
						to={`/members`}
						className="mtop-10 link side-top row aligncenter paddinglr5 hide"
					>
						<img className="link icon" src={penguin} />
						<div className="link rem08 mleft5">Members</div>
					</NavLink> */}

					<NavLink
						to={`/workspaces/user`}
						className="mtop-10 link side-top row aligncenter paddinglr5"
					>
						<img className="link icon" src={gem} />
						<div className="link rem08 mleft5">Your Workspaces</div>
					</NavLink>

					<NavLink
						to={`/workspaces/all`}
						className="mtop-10 link side-top row aligncenter paddinglr5"
					>
						<img className="link icon" src={pinwheel} />
						<div className="link rem08 mleft5">
							Explore Workspaces
						</div>
					</NavLink>

					{/* <NavLink
						to={`/inbox`}
						className="mtop-10 link side-top row aligncenter paddinglr5"
					>
						<div className="row-app">
							<img className="link icon" src={plane2} />
							<div className={`count-nots ${hidden}`}>
								{count}
							</div>
						</div>
						<div className="link rem08 mleft5">Notifications</div>
					</NavLink> */}

					{/* <NavLink
						to={`/reports`}
						className="mtop-10 link side-top row paddinglr5 hide"
					>
						<img className="link icon" src={tie} />
						<div className="link rem08 mleft5">Reports</div>
					</NavLink> */}
				</div>

				<div className="workspaces-side bk-black">
					<div className="mtop-10 row aligncenter paddinglr5 spacebetween borderbottomgreen">
						<div
							className="default side-work-title rem08 pbottom5"
							title="Coming Soon!"
						>
							Recent Workspaces
						</div>
						<div className="wk-len default rem07 pbottom5 mleft5">{`(${
							notworkspaces.length > 5 ? 5 : notworkspaces.length
						})`}</div>
					</div>
					<div className="work-sidebar">
						{notworkspaces.length > 0 ? (
							notworkspaces.slice(0, 5).map((el) => (
								<NavLink
									to={`/workspaces/${el.id}`}
									key={el.id}
									className="mtop-10 row spacebetween aligncenter"
								>
									<div className="link rem06">
										{truncateName(el.name)}
									</div>
								</NavLink>
							))
						) : (
							<div className="rem06 mtop15 mbottom15 paddinglr5">
								Use the Searchbar to discover more workspaces or
								Create one yourself!
							</div>
						)}
						<div
							className="link create-wk button"
							onClick={handleModal}
						>
							+ Create a Workspace
						</div>
						<CreateWorkspace isOpen={isOpen} onClose={onClose} />
					</div>
				</div>

				{workspaces.length > 0 ? (
					<div className="workspaces-side bk-black">
						<NavLink
							to={`/workspaces/favs`}
							className="mtop-10 row aligncenter spacebetween borderbottomgreen pbottom5"
						>
							<div className="link side-work-title rem08">
								Top 5 Fav Workspaces
							</div>
							<div className="wk-len link rem07">{`(${
								workspaces.slice(0, 5).length
							})`}</div>
						</NavLink>
						<div className="work-sidebar">
							<NavLink to={`/workspaces/favs`} id="explore-favs">
								Explore your other favorites
							</NavLink>

							{workspaces.length > 0
								? workspaces.slice(0, 5).map((el) => (
										<div key={el.id}>
											<NavLink
												to={`/workspaces/${el.id}`}
												className="mtop-10 row spacebetween aligncenter"
											>
												<div className="link rem06">
													{truncateName(el.name)}
												</div>

												<div className="row justifycenter aligncenter">
													<div className="mleft5 mright5">
														<img
															className="stars"
															src={heart}
															alt="heart"
														/>
													</div>
												</div>
											</NavLink>
										</div>
								  ))
								: null}
						</div>
					</div>
				) : null}

				{/* <div className="workspaces-side col"> */}
				<div className="workspaces-side hidden">
					<NavLink to={`#`} className="mtop-10 link side-top">
						<div className="link textcenter">Zen Mode</div>
					</NavLink>
				</div>
			</div>
		);
	} else return null;
}
