import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import Loading from "../Loading";
import {
	actionResetWorkspaces,
	thunkReadUserWorkspaces,
} from "../../store/workspaces";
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
import heart from "../../assets/heart1.png";

export default function Sidebar() {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const [errors, setErrors] = useState([]);

	//effects
	useEffect(() => {
		// let page = 1
		dispatch(thunkReadUserWorkspaces())
			.then(() => setIsLoaded(true))
			.catch(async (res) => {
				const data = await res;
				if (data.errors) {
					setErrors(data.errors);
				}
			});

		//return
		return () => actionResetWorkspaces();
	}, []);

	//selectors
	const user = useSelector((state) => state.session.user);
	const allWorkspaces = useSelector((state) => state.workspaces);

	// loaded
	if (isLoaded && user && allWorkspaces) {
		let workspaces = Object.values(allWorkspaces);
		let filtered = workspaces.filter((el) => el.fav === true);
		let notfiltered = workspaces.filter((el) => el.fav === false);

		const truncateName = (names) => {
			if (names.length > 30) {
				return `${names.substring(0, 30)}...`;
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

					<NavLink
						to={`/members`}
						className="mtop-10 link side-top row aligncenter paddinglr5"
					>
						<img className="link icon" src={penguin} />
						<div className="link rem08 mleft5">Members</div>
					</NavLink>

					<NavLink
						to={`/tasks/user`}
						className="mtop-10 link side-top row aligncenter paddinglr5"
					>
						<img className="link icon" src={pinwheel} />
						<div className="link rem08 mleft5">Workspaces</div>
					</NavLink>

					<NavLink
						to={`/inbox`}
						className="mtop-10 link side-top row aligncenter paddinglr5"
					>
						<img className="link icon" src={plane2} />
						<div className="link rem08 mleft5">Inbox</div>
					</NavLink>

					<NavLink
						to={`/reports`}
						className="mtop-10 link side-top row paddinglr5"
					>
						<img className="link icon" src={tie} />
						<div className="link rem08 mleft5">Reports</div>
					</NavLink>
				</div>

				<div className="workspaces-side bk-black">
					<NavLink
						to={`/workspaces/user`}
						className="mtop-10 row aligncenter paddinglr5 spacebetween"
					>
						<div className="link side-work-title rem07 borderbottomgreen pbottom10">
							Recently Visited New Workspaces
						</div>
						<div className="wk-len link rem07">{`(${
							workspaces.length - filtered.length
						})`}</div>
					</NavLink>
					<div className="work-sidebar">
						{notfiltered.length > 0 ? (
							notfiltered.map((el) => (
								<div key={el.id}>
									{el.fav ? null : (
										<NavLink
											to={`/workspaces/${el.id}`}
											key={el.id}
											className="mtop-10 row spacebetween aligncenter"
										>
											<div className="link rem06">
												{truncateName(el.name)}
											</div>
										</NavLink>
									)}
								</div>
							))
						) : (
							<div className="rem06 mtop15 mbottom15 paddinglr5">
								Use the Searchbar to discover more workspaces
							</div>
						)}
					</div>
				</div>

				{filtered.length > 0 ? (
					<div className="workspaces-side bk-black">
						<NavLink
							to={`/workspaces/user`}
							className="mtop-10 row aligncenter spacebetween borderbottomgreen pbottom5"
						>
							<div className="link side-work-title rem08">
								Favorite Workspaces
							</div>
							<div className="wk-len link rem07">{`(${filtered.length})`}</div>
						</NavLink>
						<div className="work-sidebar">
							{filtered.length > 0
								? filtered.map((el) => (
										<div key={el.id}>
											<NavLink
												to={`/workspaces/${el.id}`}
												className="mtop-10 row spacebetween aligncenter"
											>
												<div className="link rem06">
													{truncateName(el.name)}
												</div>

												<div className="row justifycenter aligncenter">
													<div
														to={`#`}
														className="mleft5 mright5"
													>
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

							<div
								className="link create-wk button"
								onClick={handleModal}
							>
								+ Create a Workspace
							</div>
							<CreateWorkspace
								isOpen={isOpen}
								onClose={onClose}
							/>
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
	} else return <Loading />;
}
