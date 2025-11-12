//import InClassExamples from "./components/InClassExamples";
import DebounceSearchDemo from "./components/DebounceSearchDemo";
import PaginationDemo from "./components/PaginationDemo";

function App() {
	//call our custom Hooks
	return (
		<main className="flex justify-center items-center w-[85rem] mx-auto">
			{/* <DebounceSearchDemo /> */}
			<PaginationDemo />
			{/* <InClassExamples /> */}
		</main>
	);
}

export default App;
