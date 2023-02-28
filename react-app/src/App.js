import React, { useState, useEffect } from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import { useDispatch } from "react-redux";
import LoginForm from "./components/auth/LoginForm";
import SignUpForm from "./components/auth/SignUpForm";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import UsersList from "./components/User/UsersList";
import User from "./components/User/User";
import { authenticate } from "./store/session";
import HomePage from "./components/HomePage";
import NotFoundPage from "./components/NotFoundPage";
import Scroller from "./components/Navigation/Scroller";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Colors from "./components/Colors";
import Splash from "./components/Splash";
import Sidebar from "./components/Sidebar";
import Loading from "./components/Loading";
import WorkspaceDetails from "./components/Workspaces/WorkSpaceDetails";
import AllWorkspaceIndex from "./components/Workspaces/AllWorkspaceIndex";
import UserWorkspaceIndex from "./components/Workspaces/UserWorkspaceIndex";
import ProjectDetails from "./components/Projects/ProjectDetails";

function App() {
	const [loaded, setLoaded] = useState(false);
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(authenticate()).then(() => setLoaded(true));
	}, [dispatch]);

	if (loaded) {
		return (
			<BrowserRouter>
				<Navigation isLoaded={loaded} />
				<Scroller>
					<Switch>
						<Route path="/login" exact={true}>
							<LoginForm />
						</Route>

						<Route path="/sign-up" exact={true}>
							<SignUpForm />
						</Route>

						<ProtectedRoute path="/users" exact={true}>
							<UsersList />
						</ProtectedRoute>

						<ProtectedRoute path="/users/:userId" exact={true}>
							<User />
						</ProtectedRoute>

						<ProtectedRoute path="/home" exact={true}>
							<div className="row">
								<Sidebar />
								<HomePage />
							</div>
						</ProtectedRoute>

						<ProtectedRoute path="/workspaces/all" exact={true}>
							<div className="row">
								<Sidebar />
								<AllWorkspaceIndex />
							</div>
						</ProtectedRoute>

						<ProtectedRoute path="/workspaces/user" exact={true}>
							<div className="row">
								<Sidebar />
								<UserWorkspaceIndex />
							</div>
						</ProtectedRoute>

						<ProtectedRoute
							path="/workspaces/:workspaceId/:projectId/:taskId/:subtaskId"
							exact={true}
						>
							<div className="row">
								<Sidebar />
								<UserWorkspaceIndex />
							</div>
						</ProtectedRoute>

						<ProtectedRoute
							path="/workspaces/:workspaceId/:projectId/:taskId"
							exact={true}
						>
							<div className="row">
								<Sidebar />
								<UserWorkspaceIndex />
							</div>
						</ProtectedRoute>

						<ProtectedRoute
							path="/workspaces/:workspaceId/:projectId"
							exact={true}
						>
							<div className="row justifycenter">
								{/* <Sidebar /> */}
								<ProjectDetails />
							</div>
						</ProtectedRoute>

						<ProtectedRoute
							path="/workspaces/:workspaceId"
							exact={true}
						>
							<div className="row">
								<Sidebar />
								<WorkspaceDetails />
							</div>
						</ProtectedRoute>

						<ProtectedRoute path="/tasks/user" exact={true}>
							<div className="row">
								<Sidebar />
								<UserWorkspaceIndex />
							</div>
						</ProtectedRoute>

						<Route path="/colors" exact={true}>
							<Colors />
						</Route>

						<Route path="/" exact={true}>
							<Splash />
						</Route>
						<Route path="/notfound">
							<NotFoundPage loaded={true} />
						</Route>

						<Route>
							<NotFoundPage loaded={false} />
						</Route>
					</Switch>
				</Scroller>
				<Footer isLoaded={loaded} />
			</BrowserRouter>
		);
	} else return <Loading />;
}

export default App;
