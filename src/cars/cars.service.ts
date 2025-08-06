import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Car } from './interfaces/cars.interface';

import { UpdateCarDto, CreateCarDto } from './dto';

@Injectable()
export class CarsService {

    private cars: Car[] = [
    // {
    //     id: uuid(),
    //     brand: 'Toyota',
    //     model: 'Corolla'
    // },
   
  ];

  public findAll() {
    return this.cars;
  }

  findOneById(id: string) {
    const car = this.cars.find(car => car.id === id);

    if ( !car ) throw new NotFoundException(`Car with id '${id}' not found`);

    return car;
  }

  create( createCarDto: CreateCarDto ) {

   const car: Car = {
     id: uuid(),
     ...createCarDto
   }

   this.cars.push(car);

    return car;

  }

  update( id: string, updateCarDto: UpdateCarDto) {

    let carDB = this.findOneById( id );

    if( updateCarDto.id && updateCarDto.id !== id ) 
      throw new BadRequestException(`Car id is not valid inside body`);

    this.cars = this.cars.map(car => {

      if( car.id === id){
         carDB = { ...carDB,...updateCarDto,id }
         return carDB
      }
       return car;
      
    })
    
    return carDB; // Car actualizado
  }

  delete( id: string ) {

    let car = this.findOneById( id );
    this.cars.filter( car => car.id !== id);

  }

  fillCarsWithSeedData(cars: Car[]) {
    this.cars = cars;
  }

}
