//-------------------------------------------------------

//types crud
const READ_COMMENTS = `comments/READ_COMMENTS`;
const CREATE_COMMENT = `comment/CREATE`;
const UPDATE_COMMENT = `comment/UPDATE`;
const DELETE_COMMENT = `comment/DELETE`;
const RESET_COMMENTS = "comment/RESET_COMMENTS";

//-------------------------------------------------------

// Actions

// GET
const actionReadComments = (comments) => ({
	type: READ_COMMENTS,
	comments,
});

// CREATE
const actionCreateComment = (comment) => ({
	type: CREATE_COMMENT,
	comment,
});

// EDIT
export const actionUpdateComment = (comment) => ({
	type: UPDATE_COMMENT,
	comment,
});

// DELETE
export const actionDeleteComment = (comment) => ({
	type: DELETE_COMMENT,
	comment,
});

// RESET
export const actionResetComments = () => ({
	type: RESET_COMMENTS,
});

//-------------------------------------------------------

//thunk

// GET: Get ALL by id
export const thunkReadComments = (payload) => async (dispatch) => {
	let response;
	if (payload && payload.projectId) {
		response = await fetch(`/api/comments/${0}/${payload.projectId}`);
	} else {
		response = await fetch(`/api/comments/${payload.workspaceId}/${0}`);
	}
	if (response.ok) {
		const data = await response.json();
		dispatch(actionReadComments(data));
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

// CREATE
export const thunkCreateComment = (payload) => async (dispatch) => {
	let response = await fetch(`/api/comments/`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (response.ok) {
		const data = await response.json();
		dispatch(actionCreateComment(data));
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
export const thunkUpdateComment = (payload) => async (dispatch) => {
	let response = await fetch(`/api/comments/${payload.id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateComment(data));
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
export const thunkDeleteComment = (payload) => async (dispatch) => {
	let response = await fetch(`/api/comments/${payload.id}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

	if (response.ok) {
		const data = await response.json();
		dispatch(actionDeleteComment(data));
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

// CREATE
export const thunkCreateLike = (payload) => async (dispatch) => {
	let response = await fetch(`/api/likes/`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateComment(data));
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
export const thunkDeleteLike = (payload) => async (dispatch) => {
	let response = await fetch(`/api/likes/${payload.id}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateComment(data));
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

// NOTES

// GET: Get ALL by id
export const thunkReadNotes = () => async (dispatch) => {
	let response = await fetch(`/api/comments/user`);
	if (response.ok) {
		const data = await response.json();
		dispatch(actionReadComments(data));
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

// CREATE
export const thunkCreateNote = () => async (dispatch) => {
	let response = await fetch(`/api/comments/user`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
	});
	if (response.ok) {
		const data = await response.json();
		dispatch(actionCreateComment(data));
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
	const initialState = {};
	return initialState;
}

const commentsReducer = (state = defaultState(), action) => {
	let newState;
	switch (action.type) {
		case READ_COMMENTS:
			newState = {};
			action.comments.comments.forEach((el) => (newState[el.id] = el));
			return newState;

		case CREATE_COMMENT:
			newState = { ...state };
			newState[action.comment.comment.id] = action.comment.comment;
			return newState;

		case DELETE_COMMENT:
			newState = { ...state };
			delete newState[action.comment.comment.id];
			return newState;

		case UPDATE_COMMENT:
			// console.log(`UPDATE reducer====>>>>>`, action);
			newState = { ...state };
			newState[action.comment.comment.id] = action.comment.comment;
			return newState;

		case RESET_COMMENTS:
			return defaultState();

		default:
			return state;
	}
};

export default commentsReducer;
