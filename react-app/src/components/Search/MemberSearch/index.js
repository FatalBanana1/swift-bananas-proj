//search bar

//imports
import { useEffect, useState } from "react";
import { NavLink, useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import searchIcon from "../../../assets/blueberry1.png";
import searchIcon2 from "../../../assets/splash1.png";
import { thunkSearchMembers } from "../../../store/search";
// import { removeAllSearch } from "../../store/search";
import "../Searchbar.css";
import OutsideClick from "../../Extra/OutsideClick";

//main
export default function MemberSearch() {
	//states
	let dispatch = useDispatch();
	const history = useHistory();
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
			dispatch(thunkSearchMembers(search));
		}
		// return () => removeAllSearch();
	}, [search]);

	console.log(`search===========>>>>>>>>>>>`, searchbar);

	// click handler
	const clickHandler = (e) => {
		e.preventDefault();
		if (searchbar && searchbar.length > 0) {
			temp = searchbar[0].id;
			setHide("none");
			setSearch("");
			if (search) {
				setDef("Search for Workspaces");
				history.push(`/workspaces/${temp}`);
			} else {
				setDef("0 Results Found!");
				history.push(`/workspaces/user`);
				setTimeout(() => setDef("Search for Workspaces"), 2000);
			}
		} else {
			setDef("0 Results Found!");
			setHide("none");
			setSearch("");
			history.push(`/workspaces/user`);
			setTimeout(() => setDef("Search for Workspaces"), 2000);
		}
	};
	const clickHandler2 = (id) => {
		setHide("none");
		setSearch("");
		history.push(`/workspaces/${id}`);
	};

	//outside
	const handleOutsideClick = () => {
		setHide("none");
	};

	//return
	return (
		<div className="searchit">
			<form onSubmit={clickHandler} className="row center">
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
									key={item.id}
									className="search search-res rem07 ptop5"
									onClick={() => clickHandler2(item.id)}
								>
									{`${i + 1}. ${item.name} - (${
										item.category
									})`}
								</div>
						  ))
						: null}
				</OutsideClick>
			</div>
		</div>
	);
}
