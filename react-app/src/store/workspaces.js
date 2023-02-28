//-------------------------------------------------------

//types crud

const READ_USER_WORKSPACES = `workspaces/READ_USER_WORKSPACES`;
const READ_WORKSPACE_DETAILS = `workspace/READ_DETAILS`;
const CREATE_WORKSPACE = `workspace/CREATE`;
const UPDATE_WORKSPACE = `workspace/UPDATE`;
const DELETE_WORKSPACE = `workspace/DELETE`;
const RESET_WORKSPACE = "workspace/RESET_WORKSPACE";

//-------------------------------------------------------

// Actions

// GET BY USER ID
const actionReadUserWorkspaces = (workspaces) => ({
	type: READ_USER_WORKSPACES,
	workspaces,
});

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

// GET: Get ALL by user id
export const thunkReadUserWorkspaces = () => async (dispatch) => {
	let response = await fetch(`/api/workspaces/user`);

	if (response.ok) {
		const workspaces = await response.json();
		dispatch(actionReadUserWorkspaces(workspaces));
		// console.log(`pass through the thunk dispatch=============`, workspaces);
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
export const thunkReadWorkspaceDetails = (workspaceId) => async (dispatch) => {
	let response = await fetch(`/api/workspaces/${workspaceId}`);

	if (response.ok) {
		const data = await response.json();
		// console.log(`pass through the thunk dispatch=============`, data);
		// console.log(`thunk---------------------`, data);

		dispatch(actionReadWorkspaceDetails(data));
		return data.workspace;
	} else if (response.status < 500) {
		const data = await response.json();
		if (data.errors) {
			// console.log(`pass through the ERR 404=============`, data.errors);
			return data.errors;
		}
	} else {
		return ["An error occurred. Please try again."];
	}
};

// EDIT
export const thunkUpdateworkspace =
	(workspaceId, workspace) => async (dispatch) => {
		const response = await fetch(`/api/workspaces/${workspaceId}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(workspace),
		});

		if (response.ok) {
			const updatedworkspace = await response.json();
			dispatch(
				actionUpdateWorkspace(workspaceId, updatedworkspace.workspace)
			);
			return updatedworkspace.workspace.workspace;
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
export const thunkDeleteworkspace = (workspaceId) => async (dispatch) => {
	const response = await fetch(`/api/workspaces/${workspaceId}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
	});
	// console.log("DELETE THUNK", response);
	if (response.ok) {
		const deletedworkspace = await response.json(); // { workspace : { ... }}
		// console.log("response ok", deletedworkspace.workspace);
		// TO DO:  import actionDeleteChannel, dispatch delete action for each channel in deletedworkspace.workspace.channels
		// OR: Create new channel action to reset channel store
		dispatch(actionDeleteWorkspace(deletedworkspace.workspace));
		return deletedworkspace.workspace;
	} else if (response.status < 500) {
		const data = await response.json();
		if (data.errors) {
			return data.errors;
		}
	} else {
		return ["An error occurred. Please try again."];
	}
};

//

//

//

//

//

// CREATE
export const thunkCreateworkspace = (workspace) => async (dispatch) => {
	const response = await fetch(`/api/workspaces/`, {
		method: "POST",

		headers: { "Content-Type": "application/json" },

		body: JSON.stringify(workspace),
	});

	if (response.ok) {
		const data = await response.json();

		dispatch(actionCreateWorkspace(data));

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

//

//

//

//

//

//-------------------------------------------------------

//reducer

function defaultState() {
	const initialState = {};
	return initialState;
}

const workspaceReducer = (state = defaultState(), action) => {
	let newState;

	switch (action.type) {
		case READ_USER_WORKSPACES:
			newState = { ...state };
			// console.log("Read THUNK++++++++++++++>>>>>>>>>>>>", action);
			action.workspaces.workspaces.forEach(
				(el) => (newState[el.id] = el)
			);
			return newState;

		case READ_WORKSPACE_DETAILS:
			newState = { ...state };
			// console.log("Read THUNK++++++++++++++>>>>>>>>>>>>", action);
			newState[action.workspace.workspace.id] =
				action.workspace.workspace;
			return newState;

		case DELETE_WORKSPACE:
			// console.log(`DELETE reducer====>>>>>`);
			newState = { ...state };
			delete newState[action.workspace.id];
			return newState;

		case UPDATE_WORKSPACE:
			// console.log(`UPDATE reducer====>>>>>`);
			newState = { ...state };
			newState[action.workspace.id] = action.workspace;
			return newState;

		//

		//

		//

		//

		//

		case CREATE_WORKSPACE:
			// console.log("CREATE THUNK++++++++++++++>>>>>>>>>>>>", action);
			newState = { ...state };
			newState[action.workspace.id] = action.workspace;
			return newState;

		//

		//

		//

		//

		//

		case RESET_WORKSPACE:
			return defaultState();

		default:
			return state;
	}
};

export default workspaceReducer;
