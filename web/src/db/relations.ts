import { defineRelations } from "drizzle-orm";

import { usersTable, timezonesTable } from "./schema";

export const relations = defineRelations({ users: usersTable, timezones: timezonesTable }, (r) => ({
  users: {
    defaultTimezone: r.one.timezones({
      from: r.users.homeTimezone,
      to: r.timezones.zone,
    }),
  },
}));
