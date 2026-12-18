//imports
import { useDispatch, useSelector } from "react-redux";
// import { NavLink } from "react-router-dom";
import { thunkUpdateNotif } from "../../../store/notifications";

//main
export default function ReadNotification({ notification }) {
	let dispatch = useDispatch();
	//selectors
	const user = useSelector((state) => state.session.user);

	//loaded
	if (notification && user) {
		const handleEdit = (e) => {
			e.preventDefault();
			let payload = {
				id: notification.id,
			};
			dispatch(thunkUpdateNotif(payload));
		};

		//--------------------------------------------------------

		//return
		return (
			<div
				key={notification.id}
				className="mtop-10 col justifycenter user-wk"
			>
				<div className="rem1 user-wk-name">{`${notification.message}`}</div>

				<div className="row aligncenter spacebetween mtop5">
					<div className="rem05">{`Created ${new Date(
						notification.created_at
					)
						.toUTCString()
						.slice(0, 16)}`}</div>
				</div>

				<div className="row spacebetween aligncenter">
					<div className="mtop5 rem07 row aligncenter">
						<img
							src={notification.creator.avatar}
							className="member-icon mleft5"
						></img>
						<div className="rem05">Created by</div>
						<div className="rem05 mleft5">
							{notification.creator.username}
						</div>
					</div>

					{notification.read ? (
						<div className="ligray rem06">{`Seen ${notification.updated_at.slice(
							0,
							16
						)}`}</div>
					) : (
						<div className="green pointer" onClick={handleEdit}>
							Unread
						</div>
					)}
				</div>
			</div>
		);
	}
}
