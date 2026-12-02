// Guild management system

const MODULE_ID = 'pf2e-guild-tracker';

export class GuildManager {
  constructor() {
    this.guilds = new Map();
  }

  // Add a new guild
  async addGuild(guildData = {}) {
    const id = foundry.utils.randomID();
    const guild = {
      id,
      name: guildData.name || 'New Guild',
      description: guildData.description || '',
      reputation: guildData.reputation || 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    this.guilds.set(id, guild);
    await this._save();
    return guild;
  }

  // Get a specific guild
  getGuild(id) {
    return this.guilds.get(id) || null;
  }

  // Update an existing guild
  async updateGuild(id, updates) {
    const guild = this.guilds.get(id);
    if (!guild) return null;

    const updated = foundry.utils.mergeObject(guild, updates, { overwrite: true });
    updated.updatedAt = Date.now();
    this.guilds.set(id, updated);
    await this._save();
    return updated;
  }

  // Remove a guild
  async removeGuild(id) {
    if (!this.guilds.has(id)) return false;

    this.guilds.delete(id);
    await this._save();
    return true;
  }

  // Get all guilds (as array)
  getAllGuilds() {
    return Array.from(this.guilds.values());
  }

  // Save guilds to world settings (GM only; Foundry rejects world writes from players)
  async _save() {
    await game.settings.set(MODULE_ID, 'guilds', this.getAllGuilds());
  }

  // Load guilds from world settings
  _load() {
    const stored = game.settings.get(MODULE_ID, 'guilds') || [];
    this.guilds.clear();

    for (const guild of stored) {
      if (guild?.id) this.guilds.set(guild.id, guild);
    }
  }
}
