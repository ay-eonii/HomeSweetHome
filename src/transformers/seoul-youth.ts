import { Transformer } from './transformer';
import { RawItem, CleanItem } from '../types';

export class SeoulYouthTransformer implements Transformer {
    transform(items: RawItem[]): CleanItem[] {
        return items.map(it => ({
            postId: (it.boardId as string | number) ?? null,
            bbsId: (it.bbsId as string) ?? null,
            title: (it.nttSj as string) ?? null,
            announcementDate: (it.optn1 as string) ?? null,
            applicationStartDate: (it.optn4 as string) ?? null,
            link: `https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?boardId=${it.boardId}&menuNo=400008`
        }));
    }
}
