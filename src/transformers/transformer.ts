import { RawItem, CleanItem } from '../types';

export interface Transformer {
    transform(items: RawItem[]): CleanItem[];
}
