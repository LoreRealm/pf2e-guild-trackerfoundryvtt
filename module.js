// PF2E Guild Tracker Module

import { GuildTrackerSettings } from './settings.js';
import { GuildManager } from './guild-manager.js';
import { GuildTrackerApp } from './guild-app.js';

class Pf2eGuildTracker {
  static async init() {
    console.log('PF2E Guild Tracker initializing...');
    
    // Register settings
    await GuildTrackerSettings.register();
    
    // Initialize guild manager
    game.pf2eGuildTracker = new GuildManager();
    
    // Hook into Foundry initialization
    Hooks.on('init', () => {
      console.log('PF2E Guild Tracker loaded');
    });

    // Add sidebar button when ready
    const injectButton = () => {
      if (document.querySelector('#pf2e-guild-tracker-btn')) return;

      const menu = document.querySelector('#sidebar-tabs menu');
      if (!menu) return;

      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.id = 'pf2e-guild-tracker-btn';
      btn.type = 'button';
      btn.className = 'ui-control plain icon fa-solid fa-people-group';
      btn.setAttribute('data-tooltip', 'Guild Tracker');
      btn.setAttribute('data-tooltip-direction', 'LEFT');
      btn.setAttribute('aria-label', 'Guild Tracker');
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        GuildTrackerApp.render();
      });

      li.appendChild(btn);
      menu.appendChild(li);
      console.log('PF2E Guild Tracker | Button injected');
    };

    Hooks.once('ready', () => {
      injectButton();
      Hooks.on('renderSidebar', injectButton);
      console.log('PF2E Guild Tracker | Ready');
    });
  }
}

// Initialize when ready
Hooks.once('ready', Pf2eGuildTracker.init);
