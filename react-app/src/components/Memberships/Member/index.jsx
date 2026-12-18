import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import MemberModal from "../MemberModal";

export default function Member({ owners, member, access }) {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [errors, setErrors] = useState([]);
	const [isOpen, setIsOpen] = useState(false);

	//effects
	// useEffect(() => {
	// 	// dispatch(thunk())
	// 	// 	.then(() => setIsLoaded(true))
	// 	// 	.catch(async () => {
	// 	// 		const data = await res;
	// 	// 		if (data.errors) {
	// 	// 			setErrors(data.errors);
	// 	// 		}
	// 	// 		// navigate("/notfound");
	// 	// 	});

	// 	setIsLoaded(true);
	// 	//return
	// 	return;
	// }, []);

	//selectors
	const user = useSelector((state) => state.session.user);

	const handleModal = () => {
		setIsOpen(true);
	};

	const onClose = () => {
		setIsOpen(false);
	};

	// loaded
	if (user && member) {
		let curr;
		if (user.id === member.user.id) {
			curr = member;
		}
		//return
		return (
			<div
				className="mtop5 member row aligncenter membergreen"
				onClick={handleModal}
			>
				<img src={member.user.avatar} className="member-icon"></img>
				{curr ? (
					<div className="green rem08">
						{member.user.username}
					</div>
				) : (
					<div className="member-name rem08 ligray">
						{member.user.username}
					</div>
				)}
				<MemberModal
					access={access}
					owners={owners}
					member={member}
					isOpen={isOpen}
					onClose={onClose}
				/>
			</div>
		);
	} else return null;
}
