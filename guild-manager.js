// Guild management system

export class GuildManager {
  constructor() {
    this.guilds = new Map();
  }

  static get guilds() {
    return game.pf2eGuildTracker?.guilds || null;
  }
}
