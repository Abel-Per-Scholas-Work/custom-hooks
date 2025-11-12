import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
function DebounceSearchDemo() {
	const [searchTerm, setSearchTerm] = useState("");
	const [delay, setDelay] = useState(500);
	const [resultArray, setResultArray] = useState([0, 1, 2]);
	const debounceValue = useDebounce(searchTerm, delay);

	return (
		<div className="md:w-[50%] w-auto flex flex-col p-8 gap-y-4 border-1 border-white rounded-lg">
			<h3 className="text-center text-2xl font-bold">Debounce Search Demo</h3>
			<div className="flex gap-x-2">
				<label>Debounce Delay (ms):</label>
				<input
					type="number"
					min="0"
					step="100"
					value={delay}
					onChange={(e) => setDelay(Number(e.target.value))}
				/>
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
				Debounced Value(after {delay}ms):{debounceValue}
			</div>
			<div>Simulated Search Results:</div>
			<div>
				{!debounceValue
					? "Type to see results"
					: resultArray.map((_, i) => {
							return (
								<li>
									{" "}
									Result for "{debounceValue}": Item {i}
								</li>
							);
					  })}
			</div>
		</div>
	);
}
export default DebounceSearchDemo;
