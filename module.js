// PF2E Guild Tracker Module

import { GuildTrackerSettings } from './settings.js';
import { GuildManager } from './guild-manager.js';

class Pf2eGuildTracker {
  static async init() {
    console.log('PF2E Guild Tracker initializing...');
    
    // Register settings
    await GuildTrackerSettings.register();
    
    // Hook into Foundry initialization
    Hooks.on('init', () => {
      console.log('PF2E Guild Tracker loaded');
    });
  }
}

// Initialize when ready
Hooks.once('ready', Pf2eGuildTracker.init);
