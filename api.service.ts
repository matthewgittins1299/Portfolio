import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import {map} from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {;

  constructor(private http: HttpClient) { }
  
  fetchCountryData(country: string) {
   let api = `http://api.worldbank.org/V2/country/${country}`;

   return this.http.get(api, {responseType: 'text'}).pipe(
    map((xmlString: string) => {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlString, 'application/xml');



      const countryData = {
        name: xmlDoc.querySelector('wb\\:name, name')?.textContent,
        capital: xmlDoc.querySelector('wb\\:capitalCity, capitalCity')?.textContent,
        region: xmlDoc.querySelector('wb\\:region, region')?.textContent,
        income: xmlDoc.querySelector('wb\\:incomeLevel, incomeLevel')?.textContent,
        lendingType: xmlDoc.querySelector('wb\\:lendingType, lendingType')?.textContent,
        longitude: xmlDoc.querySelector('wb\\:longitude, longitude')?.textContent,
        latitude: xmlDoc.querySelector('wb\\:latitude, latitude')?.textContent
      };

      return countryData;
    })
   );
   }



   setCountryData(country: string) {
    let subject = new Subject();

    this.fetchCountryData(country).subscribe(
      (data: any) =>{
      subject.next(data);
      subject.complete();
      }
    );

    return subject.asObservable();
   }
  }
