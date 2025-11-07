import { useState, useEffect } from "react";
function useDebounce(value: string, delay: number = 500) {
	const [debounceValue, setDebouceValue] = useState("");
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouceValue(value);
		}, delay);
		return () => {
			clearTimeout(timer);
		};
	}, [value, delay]);
	return debounceValue;
}
export default useDebounce;
