import { MongoClient } from 'mongodb';
import { Storage } from './storage';
import { CleanItem } from '../types';
import { logger } from '../logger';

export class MongoStorage implements Storage {
    private client: MongoClient;

    constructor(
        uri: string,
        private dbName: string,
        private collectionName: string
    ) {
        this.client = new MongoClient(uri);
    }

    async save(items: CleanItem[]): Promise<number> {
        await this.client.connect();

        const db = this.client.db(this.dbName);
        const col = db.collection(this.collectionName);

        const ops = items
            .filter(it => it.postId != null)
            .map(it => ({
                updateOne: {
                    filter: { $or: [{ postId: it.postId }, { postId: String(it.postId) }] },
                    update: { $set: { ...it, fetchedAt: new Date() } },
                    upsert: true
                }
            }));

        const skipped = items.length - ops.length;

        if (ops.length > 0) {
            const res = await col.bulkWrite(ops, { ordered: false });
            logger.info({ result: res }, 'MongoDB bulkWrite OK');
        } else {
            logger.warn('No items with postId found — skipped DB update.');
        }

        if (skipped > 0) {
            logger.warn({ skipped }, 'Skipped items without postId');
        }

        return ops.length;
    }

    async close(): Promise<void> {
        await this.client.close();
    }
}
