// Guild Tracker Application

export class GuildTrackerApp extends Application {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      id: 'pf2e-guild-tracker',
      title: 'PF2E Guild Tracker',
      template: 'modules/pf2e-guild-tracker/templates/guild-tracker.html',
      classes: ['pf2e-guild-tracker'],
      width: 400,
      height: 500,
      minimizable: true,
      resizable: true,
    });
  }

  getData(options = {}) {
    const data = super.getData(options);

    return foundry.utils.mergeObject(data, {
      guilds: game.pf2eGuildTracker.getAllGuilds(),
      title: 'PF2E Guild Tracker',
    });
  }

  // Only the GM can write world settings, so only the GM can edit.
  _requireGM() {
    if (game.user.isGM) return true;
    ui.notifications.warn('Only the GM can change tracked guilds.');
    return false;
  }

  activateListeners(html) {
    super.activateListeners(html);

    html.find('.add-guild').click(async (event) => {
      event.preventDefault();
      if (!this._requireGM()) return;

      await game.pf2eGuildTracker.addGuild({
        name: 'New Guild',
        description: '',
        reputation: 0,
      });
      this.render();
    });

    html.find('.guild-remove').click(async (event) => {
      event.preventDefault();
      if (!this._requireGM()) return;

      await game.pf2eGuildTracker.removeGuild(event.currentTarget.dataset.id);
      this.render();
    });

    html.find('.close').click((event) => {
      event.preventDefault();
      this.close();
    });
  }
}
