import React, { useState } from "react";
import Dropdown from "./index";
import "./Dropdown.css";

const Assignee = ({ name, avatar }) => (
	<div className="dropassignee">
		<img className="avatar" src={avatar} alt={name} />
		<div className="dropname">{name}</div>
	</div>
);

const AssigneeSelector = ({ assignees, selectedAssignee, onSelect }) => {
	const [isOpen, setIsOpen] = useState(false);
	const toggleDropdown = () => setIsOpen(!isOpen);
	return (
		<div className="assignee-selector">
			<div className="selected-assignee" onClick={toggleDropdown}>
				<img className="avatar" src={selectedAssignee.avatar} alt="" />
				<div className="dropname">{selectedAssignee.name}</div>
				<div className="dropdown-toggle">
					<i className="fas fa-caret-down"></i>
				</div>
			</div>
			{isOpen && (
				<div className="assignee-dropdown">
					{assignees.map((assignee) => (
						<div
							key={assignee.id}
							className="assignee-dropdown-item"
							onClick={() => {
								onSelect(assignee);
								setIsOpen(false);
							}}
						>
							<Assignee
								name={assignee.name}
								avatar={assignee.avatar}
							/>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default AssigneeSelector;
