import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useHistory } from "react-router-dom";
import Loading from "../Loading";
import "./HomePage.css";

export default function HomePage() {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [errors, setErrors] = useState([]);

	//effects
	useEffect(() => {
		// dispatch(thunk())
		// 	.then(() => setIsLoaded(true))
		// 	.catch(async () => {
		// 		const data = await res;
		// 		if (data.errors) {
		// 			setErrors(data.errors);
		// 		}
		// 		// history.push("/notfound");
		// 	});

		setIsLoaded(true);
		//return
		return;
	}, []);

	//selectors
	const user = useSelector((state) => state.session.user);
	// const user = useSelector((state) => state.session.user);

	// loaded
	if (isLoaded && user) {
		let date = new Date();
		//return
		return (
			<div className="home-ct">
				<div className="col justifycenter centerit">
					<div className="mtop-10 home">Home</div>
					<div className="mtop-10 date">
						{date.toUTCString().slice(0, 16)}
					</div>
					<div className="mtop-10 welcome">{`Welcome ${user.first_name}!`}</div>
				</div>
				<div className="mtop-10 grid">
					<div className="box">
						<div className="title">Priorities(tasks)</div>
						<div className="text">Buy Milk</div>
						<div className="text">Get gas</div>
						<div className="text">Do Laundry</div>
						<div className="text">
							Smile at a random person without looking creepy
						</div>
					</div>

					<div className="box">
						<div>Projects</div>
						<div className="text">
							Gather research on baby ducks
						</div>
						<div className="text">
							Raise one over the course of a few months
						</div>
						<div className="text">Laugh together</div>
						<div className="text">Cry together</div>
						<div className="text">
							Create a powerpoint presentation why ducks are
							sometimes yellow.
						</div>
					</div>

					<div className="box">
						<div>Tasks I've created</div>
					</div>

					<div className="box">
						<div>Team Members</div>
					</div>
				</div>
				<div className="margin-top" />
			</div>
		);
	} else return <Loading />;
}

// window.location.replace("/404")
