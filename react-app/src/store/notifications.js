//-------------------------------------------------------

//types crud
const READ_NOTS = `nots/READ_NOTS`;
const READ_NOTS_COUNT = `nots/READ_NOTS_COUNT`;
const UPDATE_NOT = `not/UPDATE`;
const DELETE_NOT = `not/DELETE`;
const RESET_NOTS = "nots/RESET_NOTS";

//-------------------------------------------------------

// Actions

// GET BY USER ID
const actionReadNots = (nots) => ({
	type: READ_NOTS,
	nots,
});

// GET BY USER ID
const actionReadCountNots = (nots) => ({
	type: READ_NOTS_COUNT,
	nots,
});

// EDIT
export const actionUpdateNots = (not) => ({
	type: UPDATE_NOT,
	not,
});

// DELETE
export const actionDeleteNot = (not) => ({
	type: DELETE_NOT,
	not,
});

// RESET
export const actionResetNots = () => ({
	type: RESET_NOTS,
});

//-------------------------------------------------------

//thunk

// GET: Get ALL by id
export const thunkReadNotif = (page) => async (dispatch) => {
	let response = await fetch(`/api/nots?page=${page}`);

	if (response.ok) {
		const data = await response.json();
		dispatch(actionReadNots(data));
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

// GET: Get UNREAD
export const thunkReadNotifUNREAD = (page) => async (dispatch) => {
	let response = await fetch(`/api/nots/unread?page=${page}`);

	if (response.ok) {
		const data = await response.json();
		dispatch(actionReadNots(data));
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

// GET: Get ALL by id
export const thunkNotifCount = () => async (dispatch) => {
	let response = await fetch(`/api/nots/unread/count`);

	if (response.ok) {
		const data = await response.json();
		dispatch(actionReadCountNots(data));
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

// EDIT
export const thunkUpdateNotif = (payload) => async (dispatch) => {
	let response = await fetch(`/api/nots/${payload.id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateNots(data));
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

// DELETE
export const thunkDeleteNotif = (payload) => async (dispatch) => {
	let response = await fetch(`/api/nots/${payload.id}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

	if (response.ok) {
		const data = await response.json();
		dispatch(actionDeleteNot(data));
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

//-------------------------------------------------------

//reducer

function defaultState() {
	const initialState = { notifs: {}, unread: null };
	return initialState;
}

const notsReducer = (state = defaultState(), action) => {
	let newState;
	switch (action.type) {
		case READ_NOTS:
			// console.log(`thunk for notifs=====>>>`, action);
			newState = { notifs: {}, unread: state.unread };
			action.nots.nots.forEach((el) => (newState.notifs[el.id] = el));
			newState.unread = action.nots.unread;
			return newState;

		case READ_NOTS_COUNT:
			newState = { ...state };
			newState.unread = action.nots.unread;
			return newState;

		case DELETE_NOT:
			newState = { ...state };
			delete newState.notifs[action.not.not.id];
			return newState;

		case UPDATE_NOT:
			newState = { ...state };
			newState.notifs[action.not.not.id] = action.not.not;
			newState.unread = action.not.unread;
			return newState;

		case RESET_NOTS:
			return defaultState();

		default:
			return state;
	}
};

export default notsReducer;
