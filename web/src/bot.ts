import { env } from "cloudflare:workers";

import { Seedcord } from "@seedcord/http";
import d1 from "db0/connectors/cloudflare-d1";
import { Converters, Envapter } from "envapt";
import { DB0Plugin } from "seedcord-plugin-db0/drizzle";
import { UnstorageClass } from "seedcord-plugin-unstorage";
import kv from "unstorage/drivers/cloudflare-kv-binding";

import { Uptime } from "#plugins/Uptime";

import { relations } from "./db/relations";

export const seedcord = new Seedcord({
  bot: {
    interactions: {
      path: "./handlers",
    },
    commands: {
      path: "./commands",
      guilds: Envapter.getAs("TESTING_GUILD_IDS", Converters.array(), []),
    },
  },
  subscribers: {
    path: null,
  },
  botColor: "Blurple",
  notifications: {
    developerUsername: "KTrain5369",
  },
})
  .attach("uptime", Uptime)
  .attach(
    "db",
    DB0Plugin,
    d1({
      bindingName: "DB",
    }),
    {
      relations,
    },
  )
  .attach(
    "kv",
    UnstorageClass,
    kv({
      binding: env.KV,
    }),
  );

export default seedcord;
