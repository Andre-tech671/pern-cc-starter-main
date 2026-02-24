import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

const router = express.Router();
app.use(router);

app.use('/api/v1/car', router);

let cars = [
  { id: 1, make: 'Toyota', model: 'Camry', year: 2020 },
  { id: 2, make: 'Honda', model: 'Civic', year: 2019 },
  { id: 3, make: 'Ford', model: 'Mustang', year: 2021 },  
  {id: 4, make: 'Tesla', model: 'Model 3', year: 2022 },  
  {id: 5, make: 'Chevrolet', model: 'Impala', year: 2018 },
  { id: 6, make: 'BMW', model: '3 Series', year: 2020 },
  { id: 7, make: 'Audi', model: 'A4', year: 2019 },
  { id: 8, make: 'Mercedes-Benz', model: 'C-Class', year: 2021 },
  { id: 9, make: 'Volkswagen', model: 'Golf', year: 2022 },
  { id: 10, make: 'Subaru', model: 'Outback', year: 2018 }
]

router.get('/', (req, res) => {
  res.json(cars);
});



// GET /cars/:id
// Fetch a single car by its ID from the cars array
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const car = cars.find((car) => car.id === id);

  if (!car) return res.status(400).send('Car not found');

  res.json(car);
});


router.post('/', (req, res) =>{
  const {make, model, year, price} = req.body;

  if(!make || !model || !year || !price){
    return res.status(400).json({erro: "Missing fields"});
  }

  const newCar = {
    id: cars.length + 1,
    make,
    model,
    year: Number(year),
    price: Number(price)
  };

  cars.push(newCar);

  res.status(201).json(newCar);
});



app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});




//router.post("/cars", (re,r))
//router.post('/api/v1/cars', (req, res) => { 
//  res.send("Hello from the Cars API!");
//});

//router.put('/api/v1/cars/:id', (req, res) => {
 // res.send('New Car');
//});

//
//router.delete('/api/v1/cars/:id', (req, res) => {
 // res.send('Car Deleted');
//});





