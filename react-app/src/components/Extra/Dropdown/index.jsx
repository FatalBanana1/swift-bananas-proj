import { useState } from "react";

export default function Dropdown({ options, selectedOption, onChange }) {
	const [isOpen, setIsOpen] = useState(false);
	const toggleDropdown = () => setIsOpen(!isOpen);
	return (
		<div className="dropdown">
			<div className="dropdown-toggle" onClick={toggleDropdown}>
				{selectedOption}
			</div>
			{isOpen && (
				<div className="dropdown-menu">
					{options.map((option) => (
						<div
							key={option}
							className="dropdown-item"
							onClick={() => {
								onChange(option);
								setIsOpen(false);
							}}
						>
							{option}
						</div>
					))}
				</div>
			)}
		</div>
	);
}
