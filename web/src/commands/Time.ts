import { BuilderComponent, RegisterCommand } from "@seedcord/http";

@RegisterCommand("global")
export class Time extends BuilderComponent<"command"> {
  constructor() {
    super("command");

    this.instance
      .setName("time")
      .setDescription("Time-related commands")
      .addSubcommandGroup((i) =>
        i
          .setName("manage")
          .setDescription("Manage time-related commands")
          .addSubcommand((i) => i.setName("listzones").setDescription("Set time zones.")),
      )
      .addSubcommand((i) =>
        i
          .setName("calculate")
          .setDescription("Calculate and return the local times in the set timezones.")
          .addStringOption((i) =>
            i.setName("time").setDescription("The time to query. If empty, assumes current time."),
          ),
      );
  }
}
