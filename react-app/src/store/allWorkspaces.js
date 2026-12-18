//-------------------------------------------------------

//types crud - posts
const READ_ALL_WORKSPACES = `allWorkspaces/READ_ALL`;
const READ_USER_WORKSPACES = `allWorkspaces/READ_USER_WORKSPACES`;
const READ_USER_ALL_WORKSPACES = `allWorkspaces/READ_USER_ALL_WORKSPACES`;

const RESET_ALL_WORKSPACES = "allWorkspaces/RESET_ALL_WORKSPACES";

//-------------------------------------------------------

// Actions

// GET
const actionReadAllWorkspaces = (allWorkspaces) => ({
	type: READ_ALL_WORKSPACES,
	allWorkspaces,
});

// GET BY USER ID - FAV
const actionReadUserWorkspaces = (allWorkspaces) => ({
	type: READ_USER_WORKSPACES,
	allWorkspaces,
});

// GET BY USER ID - USER
const actionUserONLYWorkspaces = (allWorkspaces) => ({
	type: READ_USER_ALL_WORKSPACES,
	allWorkspaces,
});

// RESET
export const actionResetALLWorkspaces = () => ({
	type: RESET_ALL_WORKSPACES,
});

//-------------------------------------------------------

//thunk actions

// GET: Get All
// Route: /api/workspaces
export const thunkReadAllWorkspaces = (page) => async (dispatch) => {
	let response = await fetch(`/api/workspaces?page=${page}`);

	if (response.ok) {
		const data = await response.json();
		dispatch(actionReadAllWorkspaces(data));
		return data;
	} else if (response.status < 500) {
		const data = await response.json();
		if (data.errors) {
			return data.errors;
		}
	} else {
		return ["An error occurred. Please try again."];
	}
};

// GET: Get top 5 favs
export const thunkReadUserWorkspaces = () => async (dispatch) => {
	let response = await fetch(`/api/workspaces/favs`);

	if (response.ok) {
		const workspaces = await response.json();
		dispatch(actionReadUserWorkspaces(workspaces));
		return workspaces;
	} else if (response.status < 500) {
		const data = await response.json();
		if (data.errors) {
			return data.errors;
		}
	} else {
		return ["An error occurred. Please try again."];
	}
};

// GET: Get ALL by user id
export const thunkReadFAVWorkspaces = (page) => async (dispatch) => {
	let response = await fetch(`/api/workspaces/favs/all?page=${page}`);

	if (response.ok) {
		const workspaces = await response.json();
		dispatch(actionReadUserWorkspaces(workspaces));
		return workspaces;
	} else if (response.status < 500) {
		const data = await response.json();
		if (data.errors) {
			return data.errors;
		}
	} else {
		return ["An error occurred. Please try again."];
	}
};

// GET: Get ALL by user id
export const thunkUserONLYWorkspaces = (page) => async (dispatch) => {
	let response = await fetch(`/api/workspaces/user?page=${page}`);

	if (response.ok) {
		const workspaces = await response.json();
		dispatch(actionUserONLYWorkspaces(workspaces));
		return workspaces;
	} else if (response.status < 500) {
		const data = await response.json();
		if (data.errors) {
			return data.errors;
		}
	} else {
		return ["An error occurred. Please try again."];
	}
};

//-------------------------------------------------------

//reducer

function defaultState() {
	const initialState = { all: {}, fav: {}, user: {} };
	return initialState;
}

const allWorkspacesReducer = (state = defaultState(), action) => {
	let newState = { all: {}, fav: { ...state.fav }, user: {} };

	switch (action.type) {
		case READ_ALL_WORKSPACES:
			action.allWorkspaces.allWorkspaces.forEach(
				(el) => (newState.all[el.id] = el)
			);
			return newState;

		case READ_USER_WORKSPACES:
			// console.log("Read THUNK++++++++++++++>>>>>>>>>>>>", action);
			newState = {
				all: { ...state.all },
				fav: {},
				user: { ...state.user },
			};
			action.allWorkspaces.allWorkspaces.forEach(
				(el) => (newState.fav[el.id] = el)
			);
			return newState;

		case READ_USER_ALL_WORKSPACES:
			// console.log("Read THUNK++++++++++++++>>>>>>>>>>>>", action);
			action.allWorkspaces.allWorkspaces.forEach(
				(el) => (newState.user[el.id] = el)
			);
			return newState;

		case RESET_ALL_WORKSPACES:
			return defaultState();

		default:
			return state;
	}
};

export default allWorkspacesReducer;
