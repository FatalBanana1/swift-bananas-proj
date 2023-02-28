import "./Colors.css";
export default function Colors() {
	const colors = {
		green: "#81c074",
		green2: "#abbb68",
		lipurple1: "#a797e2",
		lipurple2: "#8493C8",
		lipurple3: "#baa9f5",
		gray: "#8d8c7b",
		blue1: "#547496",
		dkblue2: "#29334c",
		dkblue1: "#111f53",
		dark: "#464e6a",
		pink: "#da3c63",
		dkpeach: "#a05559",
		lipeach: "#a2616e",
		dkmaroon: "#671428",
		orange: "#c56147",
	};

	//return
	return (
		<div>
			<div className="mtop-10">Testing Colors Here.</div>
			<div className="block">
				chunky monkeys!!!!!!!!!!!!!!!!!!!!!!!!!!!
			</div>

			<div className="margin-top"></div>

			{/* colors */}
			{Object.keys(colors).map((el, i) => (
				<div key={i} className="col aligncenter mtop-10">
					<div className="" style={{ color: colors[el] }}>
						{el}
					</div>
					<div className="" style={{ color: colors[el] }}>
						{el}
					</div>
					<div
						style={{ backgroundColor: colors[el] }}
					>{` ${el} . ${el} . ${el} `}</div>
					<div
						style={{ backgroundColor: colors[el] }}
					>{` ${el} - ${el} - ${el} `}</div>
				</div>
			))}

			<div className="margin-bot"></div>
		</div>
	);
}
