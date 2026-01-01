
// SVG Size
let width = 700,
	height = 500;


// Load CSV file
d3.csv("data/wealth-health-2014.csv", d => {

	//convert
	d.Income = +d.Income;
	d.LifeExpectancy = +d.LifeExpectancy;
	d.Population= +d.Population;

	//return
	return d;

}).then( data => {

	//sort data - countries descending by population
	let sortedData = data.sort((a,b) => b.Population - a.Population);

	//draw chart
	drawChart(sortedData)

});

//outside function drawChart()
function drawChart(data){
	//Margin object with properties for the four directions
	let margin = {top: 20, right: 10, bottom:40, left:60};

	//SVG Size
	let width=799
}
