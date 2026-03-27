/** 스크래퍼가 반환하는 raw 데이터 */
export type RawItem = Record<string, unknown>;

/** 저장용 정제 데이터 */
export interface CleanItem {
    postId: string | number | null;
    bbsId: string | null;
    title: string | null;
    announcementDate: string | null;
    applicationStartDate: string | null;
    link: string;
    [key: string]: unknown;
}
