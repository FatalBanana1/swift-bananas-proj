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
export const thunkCreateProject = (payload) => async (dispatch) => {
	const response = await fetch(`/api/projects/`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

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
export const thunkUpdateProject = (payload) => async (dispatch) => {
	const response = await fetch(`/api/projects/${payload.id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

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
export const thunkDeleteProject = (payload) => async (dispatch) => {
	const response = await fetch(`/api/projects/${payload.project_id}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
	});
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

// CREATE TASK
export const thunkCreateTask = (payload) => async (dispatch) => {
	const response = await fetch(`/api/tasks/`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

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

// EDIT TASK
export const thunkUpdateTask = (payload) => async (dispatch) => {
	const response = await fetch(`/api/tasks/${payload.id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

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

// DELETE TASK
export const thunkDeleteTask = (payload) => async (dispatch) => {
	const response = await fetch(`/api/tasks/${payload.id}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
	});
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

// CREATE SUBTask
export const thunkCreateSubtask = (payload) => async (dispatch) => {
	const response = await fetch(`/api/subtasks/`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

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

// EDIT SUBTask
export const thunkUpdateSUBtask = (payload) => async (dispatch) => {
	const response = await fetch(`/api/subtasks/${payload.id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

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

// DELETE SUBTask
export const thunkDeleteSUBtask = (payload) => async (dispatch) => {
	const response = await fetch(`/api/subtasks/${payload.id}`, {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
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
			newState = {};
			action.projects.projects.forEach((el) => (newState[el.id] = el));
			return newState;

		case CREATE_PROJECT:
			// console.log("CREATE THUNK+++++++11+++++++>>>>>>>>>>>>", action);
			newState = { ...state };
			newState[action.project.project.id] = action.project.project;
			return newState;

		case DELETE_PROJECT:
			// console.log(`DELETE reducer====>>>>>`, action);
			newState = { ...state };
			delete newState[action.project.project.id];
			return newState;

		case UPDATE_PROJECT:
			// console.log(`UPDATE reducer====>>>>>`, action);
			newState = { ...state };
			newState[action.project.project.id] = action.project.project;
			return newState;

		case RESET_PROJECTS:
			return defaultState();

		default:
			return state;
	}
};

export default projectsReducer;
