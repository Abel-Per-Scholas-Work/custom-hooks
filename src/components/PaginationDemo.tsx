import { useState } from "react";
import usePagination from "../hooks/usePagination";

function PaginationDemo() {
	const [items, setItems] = useState(
		Array.from({ length: 132 }, (_, i) => "Item " + (i + 1))
	);

	const [itemsPerPage, setItemsPerPage] = useState(10);

	const {
		currentPage,
		totalPages,
		startIndex,
		endIndex,
		itemsOnCurrentPage,
		setPage,
		nextPage,
		prevPage,
		canNextPage,
		canPrevPage,
	} = usePagination(items.length, itemsPerPage);

	// TODO: map over the currentItems and show each item in the jsx
	const currentItems = items.slice(startIndex, endIndex + 1);

	// TODO:

	return (
		<div className="w-auto flex flex-col p-8 gap-y-8 border-1 border-white rounded-lg">
			<div className="text-2xl font-bold text-center">
				<h2>Pagination Demo</h2>
			</div>
			<div className="flex justify-between">
				<div className="flex gap-x-4">
					Items per page:
					<select
						value={itemsPerPage}
						className="bg-slate-900 px-2 rounded-sm"
						onChange={(e) => setItemsPerPage(parseInt(e.target.value))}>
						<option value="5">5</option>
						<option value="10">10</option>
						<option value="15">15</option>
						<option value="20">20</option>
					</select>
				</div>
				<div>Total Items: {items.length}</div>
			</div>

			<div className="min-h-48">
				{currentItems.map((el, i) => {
					return (
						<p className="p-1">
							{i + 1}. {el}
						</p>
					);
				})}
			</div>
			<div className="flex justify-between">
				<button onClick={prevPage} disabled={!canPrevPage}>
					Previous
				</button>
				<div>
					<p>
						<span className="pe-2">Page</span>
						<input
							type="number"
							min={currentPage}
							max={totalPages}
							value={currentPage}
							onChange={(e) => setPage(Number(e.target.value))}
						/>
						of {totalPages}
					</p>
				</div>
				<button onClick={nextPage} disabled={!canNextPage}>
					Next
				</button>
			</div>
			<div className="text-center">
				<p>
					Showing items {startIndex + 1} - {endIndex + 1} (Total on this page:
					{totalPages})
				</p>
			</div>
			<div className="flex gap-x-1">
				{Array.from({ length: totalPages }).map((_, index) => {
					console.log(index, "and ", currentPage, totalPages);
					return (
						<button
							key={index}
							onClick={() => setPage(index + 1)}
							className={
								currentPage === index + 1
									? "bg-blue-500 font-bold"
									: "bg-slate-900"
							}>
							{index + 1}
						</button>
					);
				})}
			</div>
		</div>
	);
}

export default PaginationDemo;
