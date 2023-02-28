import React from "react";
import "./FullScreenModal.css";

export default function FullScreenModal({ isOpen, onClose }) {
	if (!isOpen) {
		return null;
	}

	return (
		<div className="modal-container">
			<div className="modal-content">
				<h1>Create Your!</h1>
				<h2>Start a Project, using one of our Project Templates</h2>
				<div>Here's some example content for the modal.</div>
				<button onClick={onClose}>Close</button>
			</div>
		</div>
	);
}
