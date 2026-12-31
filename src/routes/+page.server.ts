import type { PageServerLoad } from './$types';
import { storage, Schema, ConnectionStates } from '#lib/mongoose-connect.ts';

const VisitorCountLog = new Schema({ page: String, count: Number });
const Visitors = storage.model('visitors', VisitorCountLog);
const visitors = (storage.readyState === ConnectionStates.connected &&
    await Visitors.findOne({ page: 'main' }))
    ?? new Visitors({ page: 'main', count: 0 });

interface ServerData {
    visitors: number
}

export const load: PageServerLoad<ServerData> = () => {
    if (!visitors) return { visitors: 0 };

    visitors.count = (visitors.count || 0) +1;
    visitors.save();

    return { visitors: visitors.count }
}