//search bar

//imports
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import searchIcon from "../../../assets/blueberry1.png";
import searchIcon2 from "../../../assets/splash1.png";
import { thunkSearchWorkspaces } from "../../../store/search";
// import { removeAllSearch } from "../../store/search";
import "../Searchbar.css";
import OutsideClick from "../../Extra/OutsideClick";
import heart from "../../../assets/heart1.png";

//main
export default function WSpaceSearch() {
	//states
	let dispatch = useDispatch();
	const navigate = useNavigate();
	const [search, setSearch] = useState("");
	const [def, setDef] = useState("Search for Workspaces");
	let searchbar = useSelector((state) => state.search.search);
	let [hide, setHide] = useState("none");

	let temp;
	if (searchbar && searchbar.length > 0) {
		temp = searchbar[0].id;
	}
	//effects
	useEffect(() => {
		if (search.length > 0) {
			dispatch(thunkSearchWorkspaces(search));
		}
		// return () => removeAllSearch();
	}, [search]);

	// click handler
	const clickHandler = (e) => {
		e.preventDefault();
		if (searchbar && searchbar.length > 0) {
			temp = searchbar[0].id;
			setHide("none");
			setSearch("");
			if (search) {
				setDef("Search for Workspaces");
				navigate(`/workspaces/${temp}`);
			} else {
				setDef("0 Results Found!");
				navigate(`/workspaces/all`);
				setTimeout(() => setDef("Search for Workspaces"), 4000);
			}
		} else {
			setDef("0 Results Found!");
			setHide("none");
			setSearch("");
			navigate(`/workspaces/all`);
			setTimeout(() => setDef("Search for Workspaces"), 4000);
		}
	};
	const clickHandler2 = (id) => {
		setHide("none");
		setSearch("");
		navigate(`/workspaces/${id}`);
	};

	//outside
	const handleOutsideClick = () => {
		setHide("none");
	};

	const truncateName = (names) => {
		if (names.length > 40) {
			return `${names.substring(0, 40)}...`;
		}
		return names;
	};

	// console.log(`search>>>>>>>>>0--------------------------`, searchbar);

	//return
	return (
		<div className="searchit">
			<form onSubmit={clickHandler} className="row-app center">
				<input
					type="search"
					id="navbar-search"
					placeholder={def}
					value={search}
					onChange={(e) => {
						setHide("flex");
						setSearch(e.target.value);
					}}
				/>

				<NavLink
					to={`/workspaces/${temp}`}
					id="search-btn-container"
					defaultValue=""
					onClick={clickHandler}
					title="Don't smash the berries!"
				>
					<div className="search-img-ct">
						<img className="search-image" src={searchIcon} />
						<img className="search-image2" src={searchIcon2} />
					</div>
				</NavLink>
			</form>
			<div className="col" style={{ display: hide }}>
				<OutsideClick onOutsideClick={handleOutsideClick}>
					{searchbar && searchbar.length > 0
						? searchbar.map((item, i) => (
								<div
									className="search search-res rem07 ptop10"
									key={item.id}
									onClick={() => clickHandler2(item.id)}
								>
									<div className="search-res rem07 ptop10">
										{`${i + 1}. ${truncateName(item.name)}`}
										{item.fav ? (
											<img
												className="mini-icon"
												src={heart}
												alt="favorited"
											/>
										) : null}
									</div>
									{item.access ? (
										<div className="search-res rem07">
											{` - ${
												item.public
													? "Public"
													: "Private"
											} - ${item.category} - You have ${
												item.access
											} access.`}
										</div>
									) : (
										<div className="search-res rem07">
											{` - ${item.category} - Join the Workspace!`}
										</div>
									)}
								</div>
						  ))
						: null}
				</OutsideClick>
			</div>
		</div>
	);
}
