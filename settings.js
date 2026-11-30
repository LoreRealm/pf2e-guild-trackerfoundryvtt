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
  }
}
