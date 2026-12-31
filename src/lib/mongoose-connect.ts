import { createConnection } from 'mongoose';
export * from 'mongoose';
export const storage = createConnection(process.env.mdbUrl ?? 'mongodb://localhost:9000');
storage.on('error', err => console.warn(err));