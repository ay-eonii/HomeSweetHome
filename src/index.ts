import { loadConfig } from './config';
import { logger } from './logger';
import { SeoulYouthScraper } from './scrapers/seoul-youth';
import { SeoulYouthTransformer } from './transformers/seoul-youth';
import { MongoStorage } from './storage/mongo';

async function main() {
    const config = loadConfig();

    const scraper = new SeoulYouthScraper();
    const transformer = new SeoulYouthTransformer();

    const raw = await scraper.fetch(config.formOverrides);
    const items = transformer.transform(raw);

    if (items.length === 0) {
        logger.info('No items to save.');
        return;
    }

    if (!config.mongo.uri) {
        logger.warn('MONGO_URI not set — skipping MongoDB insert.');
        return;
    }

    const storage = new MongoStorage(
        config.mongo.uri,
        config.mongo.db!,
        config.mongo.collection!
    );

    try {
        await storage.save(items);
    } finally {
        await storage.close();
    }
}

main().catch(err => {
    logger.error({ err }, 'Scraper failed');
    process.exitCode = 1;
});
