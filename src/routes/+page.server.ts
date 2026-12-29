import type { PageServerLoad } from './$types';
import { storage, Schema } from '#lib/mongoose-connect.ts';

const VisitorCountLog = new Schema({ page: String, count: Number });
const Visitors = storage.model('visitors', VisitorCountLog);
const visitors = (await Visitors.findOne({ page: 'main' })) ??
    new Visitors({ page: 'main', count: 0 });

interface ServerData {
    visitors: number
}

export const load: PageServerLoad<ServerData> = () => {
    visitors.count = (visitors.count || 0) +1;
    visitors.save();

    return { visitors: visitors.count }
}