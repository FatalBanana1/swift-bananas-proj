//-------------------------------------------------------

//types crud - posts
const READ_ALL_WORKSPACES = `allWorkspaces/READ_ALL`;
// const READ_USER_WORKSPACES = `workspaces/READ_USER_WORKSPACES`;
// const READ_WORKSPACE_DETAILS = `workspace/READ_DETAILS`;
// const CREATE_WORKSPACE = `workspace/CREATE`;
// const UPDATE_WORKSPACE = `workspace/UPDATE`;
// const DELETE_WORKSPACE = `workspace/DELETE`;
const RESET_ALL_WORKSPACES = "allWorkspaces/RESET_ALL_WORKSPACES";

//-------------------------------------------------------

// Actions

// GET
const actionReadAllWorkspaces = (workspaces) => ({
	type: READ_ALL_WORKSPACES,
	workspaces,
});

// // GET BY USER ID
// const actionReadUserWorkspaces = (workspaces) => ({
// 	type: READ_USER_WORKSPACES,
// 	workspaces,
// });

// // CREATE
// const actionCreateWorkspace = (workspace) => ({
// 	type: CREATE_WORKSPACE,
// 	workspace,
// });

// // EDIT
// export const actionUpdateWorkspace = (workspace) => ({
// 	type: UPDATE_WORKSPACE,
// 	workspace,
// });

// // DELETE
// export const actionDeleteWorkspace = (workspace) => ({
// 	type: DELETE_WORKSPACE,
// 	workspace,
// });

// RESET
export const actionResetAllWorkspaces = () => ({
	type: RESET_ALL_WORKSPACES,
});

//-------------------------------------------------------

//thunk actions

// GET: Get All
// Route: /api/workspaces
export const thunkReadAllWorkspaces = () => async (dispatch) => {
	let response = await fetch(`/api/workspaces/`);

	if (response.ok) {
		const data = await response.json();
		dispatch(actionReadAllWorkspaces(data));
		return data;
	}
	// else if (response.status < 500) {
	// 	const data = await response.json();
	// 	if (data.errors) {
	// 		return data.errors;
	// 	}
	// } else {
	// 	return ["An error occurred. Please try again."];
	// }
};

// // GET: Get ALL by user id
// export const thunkReadUserWorkspaces = () => async (dispatch) => {
// 	let response = await fetch(`/api/workspaces/user`);

// 	if (response.ok) {
// 		const workspaces = await response.json();
// 		dispatch(actionReadUserWorkspaces(workspaces.workspaces));
// 		return workspaces.workspaces;
// 	} else if (response.status < 500) {
// 		const data = await response.json();
// 		if (data.errors) {
// 			return data.errors;
// 		}
// 	} else {
// 		return ["An error occurred. Please try again."];
// 	}
// };

// // CREATE
// export const thunkCreateworkspace = (workspace) => async (dispatch) => {
// 	const response = await fetch(`/api/workspaces/`, {
// 		method: "POST",
// 		headers: { "Content-Type": "application/json" },
// 		body: JSON.stringify(workspace),
// 	});

// 	if (response.ok) {
// 		const newworkspace = await response.json();
// 		dispatch(actionCreateWorkspace(newworkspace.workspace));
// 		return newworkspace.workspace;
// 	} else if (response.status < 500) {
// 		const data = await response.json();
// 		if (data.errors) {
// 			return data.errors;
// 		}
// 	} else {
// 		return ["An error occurred. Please try again."];
// 	}
// };

// // EDIT
// export const thunkUpdateworkspace =
// 	(workspaceId, workspace) => async (dispatch) => {
// 		const response = await fetch(`/api/workspaces/${workspaceId}`, {
// 			method: "PUT",
// 			headers: { "Content-Type": "application/json" },
// 			body: JSON.stringify(workspace),
// 		});

// 		if (response.ok) {
// 			const updatedworkspace = await response.json();
// 			dispatch(
// 				actionUpdateWorkspace(workspaceId, updatedworkspace.workspace)
// 			);
// 			// console.log("EDIT THUNK==============>", updatedworkspace);
// 			return updatedworkspace.workspace;
// 		} else if (response.status < 500) {
// 			const data = await response.json();
// 			// console.log("EDIT THUNK ELSE IF ==========>", data);
// 			if (data.errors) {
// 				return data.errors;
// 			}
// 		} else {
// 			return ["An error occurred. Please try again."];
// 		}
// 	};

// // DELETE
// export const thunkDeleteworkspace = (workspaceId) => async (dispatch) => {
// 	const response = await fetch(`/api/workspaces/${workspaceId}`, {
// 		method: "DELETE",
// 		headers: { "Content-Type": "application/json" },
// 	});
// 	// console.log("DELETE THUNK", response);
// 	if (response.ok) {
// 		const deletedworkspace = await response.json(); // { workspace : { ... }}
// 		// console.log("response ok", deletedworkspace.workspace);
// 		// TO DO:  import actionDeleteChannel, dispatch delete action for each channel in deletedworkspace.workspace.channels
// 		// OR: Create new channel action to reset channel store
// 		dispatch(actionDeleteWorkspace(deletedworkspace.workspace));
// 		return deletedworkspace.workspace;
// 	} else if (response.status < 500) {
// 		const data = await response.json();
// 		if (data.errors) {
// 			return data.errors;
// 		}
// 	} else {
// 		return ["An error occurred. Please try again."];
// 	}
// };

//-------------------------------------------------------

//reducer

function defaultState() {
	const initialState = {};
	return initialState;
}

const allWorkspacesReducer = (state = defaultState(), action) => {
	let newState;

	switch (action.type) {
		case READ_ALL_WORKSPACES:
			newState = {};
			action.allWorkspaces.allWorkspaces.forEach(
				(el) => (newState[el.id] = el)
			);
			return newState;

		// case READ_USER_WORKSPACES:
		// 	newState = { ...state };
		// 	action.workspaces.forEach((el) => (newState[el.id] = el));
		// 	return newState;

		// case CREATE_WORKSPACE:
		// 	// console.log("CREATE THUNK++++++++++++++>>>>>>>>>>>>", action);
		// 	newState = { ...state };
		// 	newState[action.workspace.id] = action.workspace;
		// 	return newState;

		// case DELETE_WORKSPACE:
		// 	// console.log(`DELETE reducer====>>>>>`);
		// 	newState = { ...state };
		// 	// remove deleted workspace from workspace store
		// 	// console.log("DELETE REDUCER");
		// 	// console.log("ID TO DELETE", action.workspace.id);
		// 	// console.log(newState);
		// 	delete newState[action.workspace.id];
		// 	// console.log("NEW STATE", newState);
		// 	return newState;

		// case UPDATE_WORKSPACE:
		// 	// console.log(`UPDATE reducer====>>>>>`);
		// 	newState = { ...state };
		// 	newState[action.workspace.id] = action.workspace;
		// 	// console.log("NEW UPDATE STATE==============>>>>", action.workspace);
		// 	return newState;

		case RESET_ALL_WORKSPACES:
			return defaultState();

		default:
			return state;
	}
};

export default allWorkspacesReducer;
