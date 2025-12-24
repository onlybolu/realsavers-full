import nano from 'nano';
import dotenv from 'dotenv';
dotenv.config();

const couchDbUrl = process.env.COUCHDB_URL 
const dbName = process.env.COUCHDB_DBNAME || 'app';

const couch = nano(couchDbUrl);

// Ensure the database exists
(async () => {
    try {
        await couch.db.create(dbName);
        console.log(`Database '${dbName}' created or already exists.`);
    } catch (err) {
        // 412 means database already exists, which is fine
        if (err.statusCode !== 412) {
            console.error(`Error creating database '${dbName}':`, err.message);
        }
    }
})();

const db = couch.db.use(dbName);

export default db;
