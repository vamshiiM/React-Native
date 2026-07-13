// convex/scans.ts

import { query } from './_generated/server';
import { getAuth } from './users'; // or however you get user

export const getUserScanHistory = query({
  args: {},
  handler: async (ctx) => {
    const user = await getAuth(ctx);

    const scans = await ctx.db
      .query("scans")
      .filter((q) => q.eq(q.field("userId"), user._id))
      .order("desc")
      .collect();

    const fullHistory = await Promise.all(
      scans.map(async (scan) => {
        const qr = await ctx.db.get(scan.qrId);
        return {
          ...scan,
          qrId: qr?.qrId,
        };
      })
    );

    return fullHistory;
  },
});
