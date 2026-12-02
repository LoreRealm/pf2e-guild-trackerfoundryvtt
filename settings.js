// Settings registration

export class GuildTrackerSettings {
  static register() {
    game.settings.register('pf2e-guild-tracker', 'debugMode', {
      name: 'Debug Mode',
      hint: 'Enable debug logging for troubleshooting',
      scope: 'world',
      config: true,
      type: Boolean,
      default: false
    });

    // Internal storage for the guild list (not shown in the settings UI).
    game.settings.register('pf2e-guild-tracker', 'guilds', {
      scope: 'world',
      config: false,
      type: Array,
      default: []
    });
  }
}
