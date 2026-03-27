import { RawItem } from '../types';

export interface Scraper {
    readonly name: string;
    fetch(params: Record<string, string>): Promise<RawItem[]>;
}
