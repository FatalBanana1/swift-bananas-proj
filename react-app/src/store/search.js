//-------------------------------------------

//types
const SET_SEARCH_WORKSPACES = "search/SETWORKSPACES";
const SET_SEARCH_MEMBERS = "search/SETMEMBERS";
const REMOVE_ALL_SEARCH = "search/REMOVESEARCH";

//-------------------------------------------

//reg actions
const setSearchWorkspaces = (query) => {
	return {
		type: SET_SEARCH_WORKSPACES,
		search: query,
	};
};

const setSearchMembers = (query) => {
	return {
		type: SET_SEARCH_MEMBERS,
		search: query,
	};
};

export const removeAllSearch = () => {
	return {
		type: REMOVE_ALL_SEARCH,
	};
};

//-------------------------------------------

//THUNKS

//read 1
export const thunkSearchWorkspaces = (query) => async (dispatch) => {
	const response = await fetch(`/api/search?query=${query}`);
	const data = await response.json();
	dispatch(setSearchWorkspaces(data));
	return response;
};

//read 2
export const thunkSearchMembers = (query) => async (dispatch) => {
	// console.log(`inside thunk for SEARCH-----`, search);
	const response = await fetch(`/api/search?query=${query}`);
	const data = await response.json();
	dispatch(setSearchMembers(data));
	return response;
};

// //read page 1
// export const thunkSearchWorkspacesPage = (search) => async (dispatch) => {
// 	// console.log(`inside thunk for SEARCH-----`, search);
// 	const response = await fetch(`/api/search?query=${query}`);
// 	const data = await response.json();
// 	dispatch(setSearchWorkspaces(data));
// 	return response;
// };

// //read page 2
// export const thunkSearchMembersPage = (search) => async (dispatch) => {
// 	// console.log(`inside thunk for SEARCH-----`, search);
// 	const response = await fetch(`/api/search?query=${query}`);
// 	const data = await response.json();
// 	dispatch(setSearchMembers(data));
// 	return response;
// };

//-------------------------------------------

//reducer

function defaultState() {
	const initialState = { search: null };
	return initialState;
}

// const initialState = { search: null };

const searchReducer = (state = defaultState(), action) => {
	let newState = { ...state };
	switch (action.type) {
		case SET_SEARCH_WORKSPACES: {
			newState.search = action.search.workspaces;
			return newState;
		}

		case SET_SEARCH_MEMBERS: {
			// console.log(`REDUCER search 2====>>>>`, action);
			// console.log(`REDUCER search 2====>>>>`, action.search);
			newState.search = action.search.members;
			return newState;
		}

		case REMOVE_ALL_SEARCH: {
			return defaultState();
		}

		default:
			return state;
	}
};

export default searchReducer;
