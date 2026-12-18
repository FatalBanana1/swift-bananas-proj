//-------------------------------------------------------

//types crud

// const READ_USER_WORKSPACES = `workspaces/READ_USER_WORKSPACES`;
const READ_WORKSPACE_DETAILS = `workspace/READ_DETAILS`;
const CREATE_WORKSPACE = `workspace/CREATE`;
const UPDATE_WORKSPACE = `workspace/UPDATE`;
const DELETE_WORKSPACE = `workspace/DELETE`;
const RESET_WORKSPACE = "workspace/RESET_WORKSPACE";

//-------------------------------------------------------

// Actions

// // GET BY USER ID
// const actionReadUserWorkspaces = (workspaces) => ({
// 	type: READ_USER_WORKSPACES,
// 	workspaces,
// });

// GET BY ID
const actionReadWorkspaceDetails = (workspace) => ({
	type: READ_WORKSPACE_DETAILS,
	workspace,
});

// CREATE
const actionCreateWorkspace = (workspace) => ({
	type: CREATE_WORKSPACE,
	workspace,
});

// EDIT
export const actionUpdateWorkspace = (workspace) => ({
	type: UPDATE_WORKSPACE,
	workspace,
});

// DELETE
export const actionDeleteWorkspace = (workspace) => ({
	type: DELETE_WORKSPACE,
	workspace,
});

// RESET
export const actionResetWorkspaces = () => ({
	type: RESET_WORKSPACE,
});

//-------------------------------------------------------

//thunk actions

// // GET: Get ALL by user id
// export const thunkReadUserWorkspaces = () => async (dispatch) => {
// 	let response = await fetch(`/api/workspaces/user`);

// 	if (response.ok) {
// 		const workspaces = await response.json();
// 		dispatch(actionReadUserWorkspaces(workspaces));
// 		return workspaces;
// 	} else if (response.status < 500) {
// 		const data = await response.json();
// 		if (data.errors) {
// 			return data.errors;
// 		}
// 	} else {
// 		return ["An error occurred. Please try again."];
// 	}
// };

// GET: Get ALL by user id
export const thunkReadWorkspaceDetails = (workspaceId) => async (dispatch) => {
	let response = await fetch(`/api/workspaces/${workspaceId}`);

	if (response.ok) {
		const data = await response.json();
		dispatch(actionReadWorkspaceDetails(data));
		return data.workspace;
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
export const thunkUpdateWorkspace = (payload) => async (dispatch) => {
	const response = await fetch(`/api/workspaces/${Number(payload.id)}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateWorkspace(data));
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
export const thunkDeleteWorkspace = (payload) => async (dispatch) => {
	const response = await fetch(`/api/workspaces/${payload.workspace_id}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (response.ok) {
		const data = await response.json();
		dispatch(actionDeleteWorkspace(data));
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
export const thunkCreateWorkspace = (payload) => async (dispatch) => {
	const response = await fetch(`/api/workspaces/`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (response.ok) {
		const data = await response.json();
		dispatch(actionCreateWorkspace(data));
		return data;
	} else if (response.status < 501) {
		const data = await response.json();
		if (data.errors) {
			return data.errors;
		}
	} else {
		return ["An error occurred. Please try again."];
	}
};

//-------------------------------------------------------

// EDIT - MEMBERships
export const thunkCreateMembership = (payload) => async (dispatch) => {
	const response = await fetch(`/api/memberships/`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateWorkspace(data));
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

// DELETE - MEMBERships
export const thunkDeleteMembership = (payload) => async (dispatch) => {
	const response = await fetch(`/api/memberships/${Number(payload.member_id)}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateWorkspace(data));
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

// EDIT - MEMBERships
export const thunkUpdateMembership = (payload) => async (dispatch) => {
	const response = await fetch(`/api/memberships/${Number(payload.id)}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (response.ok) {
		const data = await response.json();
		dispatch(actionUpdateWorkspace(data));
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

const workspaceReducer = (state = defaultState(), action) => {
	let newState;

	switch (action.type) {
		// case READ_USER_WORKSPACES:
		// 	newState = { ...state };
		// 	// console.log("Read THUNK++++++++++++++>>>>>>>>>>>>", action);
		// 	action.workspaces.workspaces.forEach(
		// 		(el) => (newState[el.id] = el)
		// 	);
		// 	return newState;

		case READ_WORKSPACE_DETAILS:
			newState = { ...state };
			// console.log("Read THUNK++++++++++++++>>>>>>>>>>>>", action);
			newState[action.workspace.workspace.id] =
				action.workspace.workspace;
			return newState;

		case DELETE_WORKSPACE:
			// console.log(`DELETE reducer====>>>>>`, action);
			newState = { ...state };
			delete newState[action.workspace.workspace.id];
			return newState;

		case UPDATE_WORKSPACE:
			// console.log(`UPDATE reducer====>>>>>`);
			newState = { ...state };
			newState[action.workspace.workspace.id] =
				action.workspace.workspace;
			return newState;

		case CREATE_WORKSPACE:
			// console.log("CREATE THUNK+++++++11+++++++>>>>>>>>>>>>", action);
			newState = { ...state };
			newState[action.workspace.workspace.id] =
				action.workspace.workspace;
			return newState;

		case RESET_WORKSPACE:
			return defaultState();

		default:
			return state;
	}
};

export default workspaceReducer;
