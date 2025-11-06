import { useEffect, useState } from "react";

export default function useWindowSize() {
	const [windowSize, setWindowSize] = useState({
		width: 0,
		height: 0,
	});

	useEffect(() => {
		const handleResize = () => {
			console.log(windowSize);

			const newSize = {
				...windowSize,
				width: window.innerWidth,
				height: window.innerHeight,
			};
			setWindowSize(newSize);
			console.log(windowSize);
		};

		window.addEventListener("resize", handleResize);

		return () => {
			window.removeEventListener("resize", handleResize);
		};
	}, [windowSize]);

	return windowSize;
}
