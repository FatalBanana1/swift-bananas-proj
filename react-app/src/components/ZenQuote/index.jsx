import { useState, useEffect } from "react";
import "./ZenQuote.css";

function ZenQuote() {
	const [quote, setQuote] = useState("");
	const [author, setAuthor] = useState("");

	useEffect(() => {
		fetch("/api/zen")
			.then((res) => res.json())
			.then((data) => {
				setQuote(data.quote);
				setAuthor(data.author);
			});
		// .catch((err) => console.log(err));
	}, []);

	return (
		<div className="welcome-quote">
			<p className="quote">
				"
				{quote.includes("Too many requests")
					? "You Miss 100% of the shots you don't take!"
					: quote}
				"
			</p>
			<p className="ligray">
				-{" "}
				{quote.includes("Too many requests") ? "Michael Scott" : author}
			</p>
		</div>
	);
}

export default ZenQuote;
