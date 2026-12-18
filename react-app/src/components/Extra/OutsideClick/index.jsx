import { useRef, useEffect } from "react";

export default function OutsideClick({ onOutsideClick, children }) {
	const ref = useRef(null);

	const handleClick = (event) => {
		if (ref.current && !ref.current.contains(event.target)) {
			onOutsideClick();
		}
	};

	useEffect(() => {
		document.addEventListener("mousedown", handleClick);
		return () => {
			document.removeEventListener("mousedown", handleClick);
		};
	}, []);

	return <div ref={ref}>{children}</div>;
}
