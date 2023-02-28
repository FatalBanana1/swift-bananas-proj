import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import { ModalProvider, Modal } from "./context/Modal";
import configureStore from "./store";
import * as sessionActions from "./store/session";
import App from "./App";

import "./index.css";
import { MenuModalProvider, MenuModal } from "./context/MenuModal";

const store = configureStore();

function Root() {
	return (
		<ModalProvider>
			<Provider store={store}>
				<MenuModalProvider>
					<BrowserRouter>
						<App />
						<Modal />
						<MenuModal />
					</BrowserRouter>
				</MenuModalProvider>
			</Provider>
		</ModalProvider>
	);
}

ReactDOM.render(
	<React.StrictMode>
		<Root />
	</React.StrictMode>,
	document.getElementById("root")
);
