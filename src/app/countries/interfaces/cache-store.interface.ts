import { Country } from "./countries";
import { Region } from "./region.type";

export interface CacheStores {
  byCapital: TermCountries;
  byCountries: TermCountries;
  byRegion: RegionCountries;
}

export interface TermCountries {
    term: String;
    countries: Country[];
}

export interface RegionCountries {
  region: Region;
  countries: Country[];
}
