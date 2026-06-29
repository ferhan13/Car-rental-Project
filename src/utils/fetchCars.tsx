import { CarType } from "../types";

const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '142656263fmshc864e7cd7f94a1ep1eb00fjsn049788f51e8b',
		'x-rapidapi-host': 'cars-by-api-ninjas.p.rapidapi.com'
	}
};
type Params = {
	limit?: number;
	make?: string;
	model?: string; 
	fuel_type?: string;
	year?: string;
};


const fetchCars = async ({
	
	make = "bmw" ,
	model = "m4",
	fuel_type = "",
	year = "",
	
 }: Params): Promise<CarType[]> => {
   const url =  `https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?
   make=${make}&model=${model}&fuel_type=${fuel_type}&year=${year}`; 

 

   const res = await fetch(url, options);

   const data = await res.json();
   
   
   return data;

};

export default fetchCars;