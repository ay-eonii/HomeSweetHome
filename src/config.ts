import dotenv from 'dotenv';

dotenv.config();

export interface AppConfig {
    mongo: {
        uri: string | undefined;
        db: string | undefined;
        collection: string | undefined;
    };
    formOverrides: Record<string, string>;
}

function parseCliArgs(): Record<string, string> {
    const args = process.argv.slice(2);
    const overrides: Record<string, string> = {};
    for (const a of args) {
        const idx = a.indexOf('=');
        if (idx === -1) continue;
        const k = a.slice(0, idx);
        const v = a.slice(idx + 1);
        if (k) overrides[k] = v;
    }
    return overrides;
}

export function loadConfig(): AppConfig {
    return {
        mongo: {
            uri: process.env.MONGO_URI,
            db: process.env.MONGO_DB,
            collection: process.env.MONGO_COLLECTION
        },
        formOverrides: parseCliArgs()
    };
}
