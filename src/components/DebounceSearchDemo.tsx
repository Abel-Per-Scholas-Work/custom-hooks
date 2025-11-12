import { useState } from "react";
import useDebounce from "../hooks/useDebounce";
function DebounceSearchDemo() {
	const [searchTerm, setSearchTerm] = useState("");
	const debounceValue = useDebounce(searchTerm);
	return (
		<div className="md:w-[50%] w-auto flex flex-col p-8 gap-y-4 border-1 border-white rounded-lg">
			<h3 className="text-center text-2xl font-bold">Debounce Search Demo</h3>
			<div className="flex gap-x-2">
				<label>Debounce Delay (ms):</label>
				<input type="number" />
			</div>
			<br />
			<input
				type="text"
				placeholder="Search"
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
				className="border-1 border-white p-2 rounded-lg"
			/>
			<br />
			<div className="font-bold">Current Input:{searchTerm}</div>
			<div className="font-bold">
				Debounced Value(after 500ms):{debounceValue}
			</div>
			<div>Simulated Search Results:</div>
			<div>Type to see results.</div>
		</div>
	);
}
export default DebounceSearchDemo;
