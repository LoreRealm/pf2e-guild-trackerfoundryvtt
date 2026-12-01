// Guild Tracker Application
import { Application } from 'foundry';

const { mergeObject } = foundry.utils;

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
    
    // Get all guilds from the manager
    const guilds = Array.from(game.pf2eGuildTracker.guilds.values());
    
    return foundry.utils.mergeObject(data, {
      guilds: guilds,
      title: 'PF2E Guild Tracker',
    });
  }

  activateListeners(html) {
    super.activateListeners(html);

    // Add new guild button
    html.find('.add-guild').click(async (event) => {
      event.preventDefault();
      
      const guild = await game.pf2eGuildTracker.addGuild({
        name: 'New Guild',
        description: '',
        reputation: 0,
      });
      
      this.render(true);
    });

    // Remove guild button
    html.find('.guild-remove').click(async (event) => {
      event.preventDefault();
      const id = event.currentTarget.dataset.id;
      await game.pf2eGuildTracker.removeGuild(id);
      this.render(true);
    });
  }

  async _updateObject(event, formData) {
    return super._updateObject(event, formData);
  }
}
