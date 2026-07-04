import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
  address: {
    street: string;
    city: string;
    country: string;
    postalCode: string;
  };
};

@Injectable()
export class PersonalDataService {
  private readonly firstNames = [
    { name: 'Ali', gender: 'male' },
    { name: 'Sara', gender: 'female' },
    { name: 'Reza', gender: 'male' },
    { name: 'Mina', gender: 'female' },
    { name: 'John', gender: 'male' },
    { name: 'Emma', gender: 'female' },
  ];
  private readonly lastNames = ['Ahmadi', 'Karimi', 'Hosseini', 'Smith', 'Brown'];
  private readonly locations = [
    { city: 'Tehran', country: 'Iran' },
    { city: 'Shiraz', country: 'Iran' },
    { city: 'Isfahan', country: 'Iran' },
    { city: 'Tabriz', country: 'Iran' },
    { city: 'New York', country: 'United States' },
  ];
  private readonly streets = ['Azadi St', 'Valiasr St', 'Main St', 'Oak Ave'];

  createRandomPerson(): Person {
    const personName = this.pick(this.firstNames);
    const firstName = personName.name;
    const lastName = this.pick(this.lastNames);
    const location = this.pick(this.locations);

    return {
      id: randomUUID(),
      firstName,
      lastName,
      email: `${firstName}.${lastName}${this.randomNumber(10, 999)}@example.com`.toLowerCase(),
      phone: `09${this.randomNumber(100000000, 999999999)}`,
      age: this.randomNumber(18, 80),
      gender: personName.gender,
      address: {
        street: `${this.randomNumber(1, 200)} ${this.pick(this.streets)}`,
        city: location.city,
        country: location.country,
        postalCode: String(this.randomNumber(1000000000, 9999999999)),
      },
    };
  }

  private pick<T>(items: T[]): T {
    return items[this.randomNumber(0, items.length - 1)];
  }

  private randomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
