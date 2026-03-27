import { CleanItem } from '../types';

export interface Storage {
    save(items: CleanItem[]): Promise<number>;
    close(): Promise<void>;
}
