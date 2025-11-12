import { useState } from "react";
import usePagination from "../hooks/usePagination";

function PaginationDemo() {
	const [items, setItems] = useState(
		Array.from({ length: 100 }, (_, i) => "Item " + (i + 1))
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
		<div>
			<div className="text-2xl font-bold text-center">
				<h2>Pagination Demo</h2>
			</div>
			<div>
				Items per page:
				<select
					value={itemsPerPage}
					onChange={(e) => setItemsPerPage(parseInt(e.target.value))}>
					<option value="5">5</option>
					<option value="10">10</option>
					<option value="15">15</option>
					<option value="20">20</option>
				</select>
				<div>Total Items: {items.length}</div>
			</div>

			<div>
				{currentItems.map((el, i) => {
					return (
						<p>
							{i + 1}. {el}
						</p>
					);
				})}
			</div>
			<div>
				<button onClick={prevPage} disabled={!canPrevPage}>
					Previous
				</button>
				<div>
					<p>
						Page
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
			<div>
				<p>
					Showing items {startIndex + 1} - {endIndex + 1} (Total on this page:
					{totalPages})
				</p>
			</div>
			<div>
				{Array.from({ length: totalPages }).map((_, index) => {
					console.log(index, "and ", currentPage, totalPages);
					return (
						<button key={index} onClick={() => setPage(index + 1)}>
							{currentPage === index + 1 && "Page"}
							{index + 1}
						</button>
					);
				})}
			</div>
		</div>
	);
}

export default PaginationDemo;
