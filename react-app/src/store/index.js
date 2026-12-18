import { createStore, combineReducers, applyMiddleware, compose } from "redux";
import { thunk } from "redux-thunk";
import session from "./session";
import searchReducer from "./search";
import workspaceReducer from "./workspaces";
import allWorkspacesReducer from "./allWorkspaces";
import projectsReducer from "./projects";
import commentsReducer from "./comments";
import notsReducer from "./notifications";

const rootReducer = combineReducers({
	session,
	search: searchReducer,
	workspaces: workspaceReducer,
	allWorkspaces: allWorkspacesReducer,
	projects: projectsReducer,
	comments: commentsReducer,
	nots: notsReducer,
});

const composeEnhancers =
	(import.meta.env.DEV && typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;
const enhancer = composeEnhancers(applyMiddleware(thunk));

const configureStore = (preloadedState) => {
	return createStore(rootReducer, preloadedState, enhancer);
};

export default configureStore;
