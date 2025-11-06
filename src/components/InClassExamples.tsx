import useLocalStorage from "../hooks/useLocalStorage";
import useForm from "../hooks/useForm";
import useFetchData from "../hooks/useFetchData";

function InClassExamples() {
	//call our custom Hooks

	const [localStorage, setLocalStorage] = useLocalStorage("username", "Abel");
	const [theme, setTheme] = useLocalStorage("theme", "light");
	const { data, loading, error } = useFetchData(
		"https://jsonplaceholder.typicode.com/todos"
	);
	// For a SignIn Form:
	const initialValues = { email: "", password: "" };
	const { values, handleChange, handleSubmit, resetForm } =
		useForm(initialValues);

	return (
		<>
			<h1>Custom Hooks</h1>

			<button onClick={() => setLocalStorage("Abe")}>
				Update Username: {localStorage}
			</button>

			<button onClick={() => setTheme("light")}>Theme: {theme}</button>
			<form onSubmit={handleSubmit}>
				<input value={values.email} onChange={handleChange} name="email" />
				<input
					value={values.password}
					onChange={handleChange}
					name="password"
				/>
				<button type="submit" onSubmit={handleSubmit}>
					Submit
				</button>
			</form>

			{loading && <div>Loading...</div>}

			{error && <div>{error.message}</div>}

			{data && data.map((todo) => <div key={todo.id}>{todo.title}</div>)}
		</>
	);
}

export default InClassExamples;
