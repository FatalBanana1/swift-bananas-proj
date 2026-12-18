//imports
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "../MyNotes.css";
import {
	thunkDeleteComment,
	thunkUpdateComment,
} from "../../../store/comments";

//main
export default function Note({ note }) {
	let dispatch = useDispatch();
	//states
	const [message, setMessage] = useState(note.message);
	const [saved, setSaved] = useState("");

	//selectors
	const user = useSelector((state) => state.session.user);

	// loaded
	if (user) {
		//--------------------------------------------
		//handlers

		const handleEditNote = (e) => {
			e.preventDefault();
			if ((!saved && note.message === "") || message === "") {
				let payload = {
					id: note.id,
					access: "Owner",
				};
				setSaved("");
				dispatch(thunkDeleteComment(payload));
			}
			if (saved && message) {
				let payload = {
					...note,
					message,
					access: "Owner",
					creator: { id: note.creator_id },
					workspace_id: null,
					project_id: null,
					public: false,
				};
				dispatch(thunkUpdateComment(payload)).then((data) => {
					if (data && !data.errors) {
						setSaved("");
					}
				});
			}
		};

		const handleType = (e) => {
			if (note.message !== e.target.value) {
				setSaved("lipurple3");
			}
			if (note.message === e.target.value) {
				setSaved("");
			}
			setMessage(e.target.value);
		};

		const handleKeyDown = (e) => {
			if (e.key === "Enter") {
				setMessage(message.trim());
				handleEditNote(e);
			}
			if (e.key === "Escape") {
				setMessage(note.message);
				setSaved("");
			}
			if (e.key === "Delete") {
				setMessage("");
				setSaved("");
			}
		};
		const handleInput = (e) => {
			e.target.style.height = "auto";
			e.target.style.height = `${e.target.scrollHeight}px`;
		};

		//--------------------------------------------

		// console.log(`notes----------------------------------`, note);

		//return
		return (
			<div className={`winherit ${saved}`}>
				<div className="winherit">
					<textarea
						className={`note-input ${saved}`}
						value={message}
						onChange={handleType}
						onInput={handleInput}
						placeholder={`(New Note)`}
						onKeyDown={handleKeyDown}
						style={{ height: `auto` }}
					/>
				</div>
			</div>
		);
	} else return null;
}
