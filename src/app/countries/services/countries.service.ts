import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { Country} from '../interfaces/countries';
import { CacheStores } from '../interfaces/cache-store.interface';
import { Region } from '../interfaces/region.type';

@Injectable({ providedIn: 'root' })
export class CountriesService {
  private apiUrl: string = 'https://restcountries.com/v3.1';

  public cacheStore: CacheStores = {
    byCapital: { term: '', countries: []},
    byCountries: { term: '', countries: []},
    byRegion: { region: '', countries: []}
  }

  constructor(private http: HttpClient) {
    this.loadToLocalStorage();
  }

  private getCountriesRequest(url: string): Observable<Country[]> {
    return this.http.get<Country[]>(url).pipe(
      catchError(() => of([]))
    );
  }

  private saveToLocalStorage() {
    localStorage.setItem('cacheStore', JSON.stringify( this.cacheStore));
  }

  private loadToLocalStorage() {
    if (!localStorage.getItem('cacheStore')) return;
    this.cacheStore = JSON.parse(localStorage.getItem('cacheStore')!)
  }

  searchCapital(term: String): Observable<Country[]> {
    return this.getCountriesRequest(`${this.apiUrl}/capital/${term}`)
      .pipe(
        tap(
          countries => this.cacheStore.byCapital = { term: term, countries: countries}
        ),
        tap(
          () => this.saveToLocalStorage()
        )
      );
    ;
  }

  searchCountry(term: String): Observable<Country[]> {
    return this.getCountriesRequest(`${this.apiUrl}/name/${term}`)
    .pipe(
      tap(
        countries => this.cacheStore.byCountries = { term: term, countries: countries}
      ),
      tap(
        () => this.saveToLocalStorage()
      )
    );
  }

  searchRegion(term: Region): Observable<Country[]> {
    return this.getCountriesRequest(`${this.apiUrl}/region/${term}`)
    .pipe(
      tap(
        countries => this.cacheStore.byRegion = { region: term, countries: countries}
      ),
      tap(
        () => this.saveToLocalStorage()
      )
    );
  }

  searchCountryByAlphaCode(code: string): Observable<Country | null> {
    return this.http.get<Country[]>(`${this.apiUrl}/alpha/${code}`).pipe(
      map((countries) => (countries.length > 0 ? countries[0] : null)),
      catchError(() => of(null))
    );
  }
}
