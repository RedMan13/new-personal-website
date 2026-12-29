import { createConnection } from 'mongoose';
export * from 'mongoose';
export const storage = createConnection(process.env.mdbUrl ?? '');