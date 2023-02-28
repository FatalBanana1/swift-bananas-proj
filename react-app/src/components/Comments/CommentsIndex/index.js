import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useHistory, useParams } from "react-router-dom";
import {
	actionResetComments,
	thunkReadComments,
} from "../../../store/comments";
import Loading from "../../Loading";
import heart1 from "../../../assets/heart1.png";
import "../Comments.css";

export default function CommentsIndex({ workspaceId, projectId }) {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [errors, setErrors] = useState([]);
	const [isFocused, setIsFocused] = useState(false);
	const [value, setValue] = useState("");
	const params = useParams();

	//effects
	useEffect(() => {
		let payload;
		if (projectId) {
			payload = {
				projectId,
			};
			dispatch(thunkReadComments(payload))
				.then(() => setIsLoaded(true))
				.catch(async (res) => {
					const data = await res;
					if (data.errors) {
						setErrors(data.errors);
					}
					// history.push("/notfound");
				});
		} else {
			payload = {
				workspaceId,
			};
			dispatch(thunkReadComments(payload))
				.then(() => setIsLoaded(true))
				.catch(async (res) => {
					const data = await res;
					if (data.errors) {
						setErrors(data.errors);
					}
					// history.push("/notfound");
				});
		}
		//return
		return () => actionResetComments();
	}, []);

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

	//selectors
	const user = useSelector((state) => state.session.user);
	const allComments = useSelector((state) => state.comments);

	// loaded
	if (isLoaded && user && allComments) {
		const comments = Object.values(allComments);
		// console.log(`inside COMMENTS!!!!++++++++++++`, comments);

		//return
		return (
			<div className="ct">
				<div className="wk-messages-ct mtop15">
					{/* <div className="rem15 messages-title link">Comments</div> */}
					{comments && comments.length > 0
						? comments.map((el) => (
								<div key={el.id} className="wk-message-top">
									<div className="rem1 row aligncenter">
										<img
											src={el.creator.avatar}
											className="comment-icon mleft5 msg-avatar link"
										></img>

										<div className="rem12 message-username link">
											{el.creator.username}
										</div>
										<div className="winherit rem08 posted-message-date">{`Posted ${new Date(
											el.created_at
										)
											.toUTCString()
											.slice(0, 16)}`}</div>
									</div>

									<div className="wk-message rem08">
										<div className="inner-message">
											{el.message}
										</div>
										{el.likes > 0 ? (
											<div className="comment-likes row aligncenter">
												<img
													className="mleft5 stars"
													src={heart1}
													alt="likes"
												/>
												<div className="mleft5">
													{el.likes}
												</div>
											</div>
										) : (
											<div className="comment-likes row aligncenter">
												<img
													className="mleft5 stars"
													src={heart1}
													alt="likes"
												/>
											</div>
										)}
									</div>
								</div>
						  ))
						: null}
				</div>

				<form className="rem1" onSubmit={handleSubmit}>
					<div className={`shower ${isFocused ? "focused" : ""}`}>
						<textarea
							type="text"
							className="grower rem1"
							onFocus={handleFocus}
							onKeyDown={handleKeyDown}
							onBlur={handleBlur}
							value={value}
							onChange={(e) => setValue(e.target.value)}
						/>
					</div>
				</form>
				<div className="margin-top"></div>
			</div>
		);
	} else return <Loading />;
}
