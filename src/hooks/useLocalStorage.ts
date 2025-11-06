import { useEffect, useState } from "react";

export default function useLocalStorage(key: string, initialValue: any) {
	const [storeValue, setStoreValue] = useState(() => {
		try {
			//read from localStorage
			const value = localStorage.getItem(key);

			if (value) {
				return JSON.parse(value);
			} else {
				return initialValue;
			}
		} catch (error) {
			//handle Errors
			console.log(error);
			//not necessary but just incase
			return initialValue;
		}
	});
}
