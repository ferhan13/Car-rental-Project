import { CarType } from "../types";

const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '63a58e5b24msh3c3490058a3bc22p1982d5jsnc31372811937',
		'x-rapidapi-host': 'cars-by-api-ninjas.p.rapidapi.com'
	}
};


const fetchCars = async (): Promise<CarType[]> => {
   const url = 'https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?model=m5';

   const res = await fetch(url, options);

   const data = await res.json();
   
   return data;
};

export default fetchCars;