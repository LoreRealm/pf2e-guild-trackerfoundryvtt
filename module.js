// PF2E Guild Tracker Module

import { GuildTrackerSettings } from './settings.js';
import { GuildManager } from './guild-manager.js';
import { GuildTrackerApp } from './guild-app.js';

console.groupCollapsed('%c PF2E Guild Tracker %c Loading...', 'background: #2563eb; color: white; padding: 2px 6px; border-radius: 4px;', 'background: #transparent; color: inherit;');
console.log('PF2E Guild Tracker loading...');

// API key validation
const validateApiKey = () => {
  const storedKey = game.settings.get('pf2e-guild-tracker', 'apiKey');
  const expectedKey = game.settings.get('pf2e-guild-tracker', 'expectedApiKey');
  
  if (!storedKey || !expectedKey) return false;
  return storedKey === expectedKey;
};

// Register settings during Foundry's init hook
Hooks.on('init', () => {
  console.log('%c PF2E Guild Tracker %c Init hook fired', 'background: #2563eb; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #10b981;');
  try {
    GuildTrackerSettings.register();
    game.pf2eGuildTracker = new GuildManager();
    console.log('%c PF2E Guild Tracker %c Settings registered, GuildManager initialized', 'background: #2563eb; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #10b981;');
  } catch (err) {
    console.error('%c PF2E Guild Tracker %c Init error:', 'background: #2563eb; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #ef4444;', err);
  }
});

// Add sidebar button when ready
const injectButton = () => {
  if (document.querySelector('#pf2e-guild-tracker-btn')) return;

  const menu = document.querySelector('#sidebar-tabs ol') || document.querySelector('#sidebar-tabs menu');
  if (!menu) {
    console.warn('PF2E Guild Tracker | Could not find sidebar menu');
    return;
  }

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
    
    if (!validateApiKey()) {
      ui.notifications.error('PF2E Guild Tracker: Invalid or missing API key');
      console.warn('PF2E Guild Tracker | Blocked - invalid API key');
      return;
    }
    
    const app = new GuildTrackerApp();
    app.render(true);
  });
  li.appendChild(btn);
  menu.appendChild(li);
  console.log('PF2E Guild Tracker | Button injected');
};
console.groupEnd();

Hooks.once('ready', async () => {
  console.log('%c PF2E Guild Tracker %c Ready hook fired - injecting button', 'background: #2563eb; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #10b981;');
  try {
    await game.pf2eGuildTracker._load().catch(() => {});
    injectButton();
    Hooks.on('renderSidebar', injectButton);
    console.log('%c PF2E Guild Tracker %c Ready complete', 'background: #2563eb; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #10b981;');
  } catch (err) {
    console.error('%c PF2E Guild Tracker %c Ready error:', 'background: #2563eb; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #ef4444;', err);
  }
  console.groupEnd();
});

