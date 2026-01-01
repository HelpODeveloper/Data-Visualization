
// Global variable with 60 attractions (JSON format)
// console.log(attractionData);

dataFiltering();

function dataFiltering() {
	let attractions = attractionData;

	console.log('hello from your js file. Good luck with the lab!')


	let sortedData = attractionData.sort( (a,b) => {
		return b.price - a.price;
	})

	let filteredData= sortedData.filter((el, i) => {
		return (i <=4)
	})

	let selectBox = document.getElementById("attraction-category");
	let selectedValue = selectBox.value;

	console.log(selectedValue)

	renderBarChart(filteredData)

}


	/* **************************************************
	 *
	 * ADD YOUR CODE HERE (ARRAY/DATA MANIPULATION)
	 *
	 * CALL THE FOLLOWING FUNCTION TO RENDER THE BAR-CHART:
	 *
	 * renderBarChart(data)
	 *
	 * - 'data' must be an array of JSON objects
	 * - the max. length of 'data' is 5
	 *
	 * **************************************************/

