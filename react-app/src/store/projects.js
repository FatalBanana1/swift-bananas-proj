//-------------------------------------------------------

//types crud
const READ_PROJECTS = `projects/READ_PROJECTS`;
const READ_PROJECTS_DETAILS = `project/READ_DETAILS`;
const CREATE_PROJECT = `project/CREATE`;
const UPDATE_PROJECT = `project/UPDATE`;
const DELETE_PROJECT = `project/DELETE`;
const RESET_PROJECTS = "project/RESET_PROJECTS";

//-------------------------------------------------------

// Actions

// GET BY USER ID
const actionReadUserProjects = (projects) => ({
	type: READ_PROJECTS,
	projects,
});

// CREATE
const actionCreateProject = (project) => ({
	type: CREATE_PROJECT,
	project,
});

// EDIT
export const actionUpdateProject = (project) => ({
	type: UPDATE_PROJECT,
	project,
});

// DELETE
export const actionDeleteProject = (project) => ({
	type: DELETE_PROJECT,
	project,
});

// RESET
export const actionResetProjects = () => ({
	type: RESET_PROJECTS,
});

//-------------------------------------------------------

//thunk actions

// GET: Get ALL by user id
export const thunkReadUserProjects = (id) => async (dispatch) => {
	let response = await fetch(`/api/projects/${id}`);
	if (response.ok) {
		const projects = await response.json();
		dispatch(actionReadUserProjects(projects));
		return projects;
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
export const thunkCreateproject = (payload) => async (dispatch) => {
	const response = await fetch(
		`/api/workspaces/${payload.workspaceId}/${payload.projectId}`,
		{
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		}
	);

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
export const thunkUpdateproject = (payload) => async (dispatch) => {
	const response = await fetch(
		`/api/workspaces/${payload.workspaceId}/${payload.projectId}`,
		{
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		}
	);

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
	const response = await fetch(
		`/api/workspaces/${payload.workspaceId}/${payload.projectId}/${payload.projectId}`,
		{
			method: "DELETE",
			headers: { "Content-Type": "application/json" },
		}
	);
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

const projectsReducer = (state = defaultState(), action) => {
	let newState;

	switch (action.type) {
		case READ_PROJECTS:
			// console.log("Read THUNK++++++++++++++>>>>>>>>>>>>", action);
			newState = { ...state };
			action.projects.projects.forEach((el) => (newState[el.id] = el));
			return newState;

		case CREATE_PROJECT:
			// console.log("CREATE THUNK++++++++++++++>>>>>>>>>>>>", action);
			newState = { ...state };
			newState[action.project.id] = action.project;
			return newState;

		case DELETE_PROJECT:
			// console.log(`DELETE reducer====>>>>>`);
			newState = { ...state };
			delete newState[action.project.id];
			return newState;

		case UPDATE_PROJECT:
			// console.log(`UPDATE reducer====>>>>>`);
			newState = { ...state };
			newState[action.project.id] = action.project;
			return newState;

		case RESET_PROJECTS:
			return defaultState();

		default:
			return state;
	}
};

export default projectsReducer;
