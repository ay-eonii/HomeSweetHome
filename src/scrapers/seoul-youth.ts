import axios from 'axios';
import { Scraper } from './scraper';
import { RawItem } from '../types';

const API_URL = 'https://soco.seoul.go.kr/youth/pgm/home/yohome/bbsListJson.json';

const defaultForm: Record<string, string> = {
    bbsId: 'BMSR00015',
    pageIndex: '1',
    searchAdresGu: '',
    searchCondition: '',
    searchKeyword: '',
    optn2: '',
    optn5: ''
};

export class SeoulYouthScraper implements Scraper {
    readonly name = 'seoul-youth-housing';

    async fetch(overrides: Record<string, string>): Promise<RawItem[]> {
        const form = { ...defaultForm, ...overrides };
        const body = new URLSearchParams(form).toString();

        try {
            const res = await axios.post(API_URL, body, {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
                timeout: 15000
            });

            const data = res.data;
            const list: unknown[] =
                data && typeof data === 'object' && 'resultList' in data
                    ? (data as any).resultList
                    : [];

            return Array.isArray(list) ? list.filter((item): item is RawItem => !!item) : [];
        } catch (err: any) {
            if (axios.isAxiosError(err)) {
                throw new Error(
                    `Request failed: ${err.message} ${err.response?.status ?? ''} ${JSON.stringify(err.response?.data ?? '')}`
                );
            }
            throw err;
        }
    }
}
