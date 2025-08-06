import { Injectable } from '@nestjs/common';
import { CARS_SEED } from './data/cars.seed';
import { BRANDS_SEED } from './data/brands.seed';
import { CarsService } from 'src/cars/cars.service';
import { BrandsService } from 'src/brands/brands.service';

@Injectable()
export class SeedService {

  constructor(
    private readonly carsService: CarsService,
    private readonly brandsService: BrandsService,
  ){}
  
  populateDB() {

    // CARS_SEED
    // BRANDS_SEED
    this.carsService.fillCarsWithSeedData(CARS_SEED);
    this.brandsService.fillBrandsWithSeedData(BRANDS_SEED);
    

    return 'SEED executed successfully';

  }

  //TODO: DE TAREA TENGO QUE HACER LO MISMO QUE HICE CON EL CARS SERVICE PERO AHORA CON EL BRANDS SERVICE
  //  LUEGO DE EJECUTAR EL SEED EN POSTMAN TIENEN QUE APARECER LAS BRANDS



  

}
