//-------------------------------------------------------

//types crud
const READ_COMMENTS = `comments/READ_COMMENTS`;
const CREATE_COMMENT = `comment/CREATE`;
const UPDATE_COMMENT = `comment/UPDATE`;
const DELETE_COMMENT = `comment/DELETE`;
const RESET_COMMENTS = "comment/RESET_COMMENTS";

//-------------------------------------------------------

// Actions

// GET BY USER ID
const actionReadComments = (comments) => ({
	type: READ_COMMENTS,
	comments,
});

// CREATE
const actionCreateProject = (comment) => ({
	type: CREATE_COMMENT,
	comment,
});

// EDIT
export const actionUpdateProject = (comment) => ({
	type: UPDATE_COMMENT,
	comment,
});

// DELETE
export const actionDeleteProject = (comment) => ({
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
	let response;
	if (payload && payload.projectId) {
		response = await fetch(
			`/api/comments/${payload.workspaceId}/${payload.projectId}`,
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			}
		);
	} else {
		response = await fetch(`/api/comments/${payload.workspaceId}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});
	}

	if (response.ok) {
		const data = await response.json();
		dispatch(actionCreateProject(data));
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
	let response;
	if (payload && payload.projectId) {
		response = await fetch(
			`/api/comments/${payload.workspaceId}/${payload.projectId}`,
			{
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			}
		);
	} else {
		response = await fetch(`/api/comments/${payload.workspaceId}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});
	}

	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateProject(data));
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
export const thunkDeleteproject = (payload) => async (dispatch) => {
	let response;
	if (payload && payload.projectId) {
		response = await fetch(
			`/api/comments/${payload.workspaceId}/${payload.projectId}`,
			{
				method: "DELETE",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			}
		);
	} else {
		response = await fetch(`/api/comments/${payload.workspaceId}`, {
			method: "DELETE",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});
	}

	if (response.ok) {
		const data = await response.json();
		dispatch(actionDeleteProject(data));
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
			// console.log("Read THUNK++++++++++++++>>>>>>>>>>>>", action);
			newState = { ...state };
			action.comments.comments.forEach((el) => (newState[el.id] = el));
			return newState;

		case CREATE_COMMENT:
			// console.log("CREATE THUNK++++++++++++++>>>>>>>>>>>>", action);
			newState = { ...state };
			newState[action.comment.id] = action.comment;
			return newState;

		case DELETE_COMMENT:
			// console.log(`DELETE reducer====>>>>>`);
			newState = { ...state };
			delete newState[action.comment.id];
			return newState;

		case UPDATE_COMMENT:
			// console.log(`UPDATE reducer====>>>>>`);
			newState = { ...state };
			newState[action.comment.id] = action.comment;
			return newState;

		case RESET_COMMENTS:
			return defaultState();

		default:
			return state;
	}
};

export default commentsReducer;
