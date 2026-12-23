/* cursor glow */
const glow = document.getElementById('cursor-glow');
if (glow) {
  document.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  });
}

/* nav + progress */
const nav = document.getElementById('navbar');
const progress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  if (progress) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? Math.min(window.scrollY / h, 1) : 0})`;
  }
}, { passive: true });

/* mobile nav */
const burger = document.getElementById('nav-burger');
const navLinks = document.getElementById('nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

/* router */
const ROUTES = ['home', 'features', 'docs', 'premium', 'invite', 'legal'];
function setRoute(route, push = true) {
  if (!ROUTES.includes(route)) route = 'home';
  document.querySelectorAll('.route').forEach(el => el.classList.toggle('active', el.id === `route-${route}`));
  document.querySelectorAll('.nav-link[data-route]').forEach(a => a.classList.toggle('active', a.dataset.route === route));
  if (push && location.hash !== `#${route}`) history.pushState(null, '', `#${route}`);
  window.scrollTo({ top: 0, behavior: 'auto' });
  document.querySelectorAll(`#route-${route} .reveal`).forEach(el => {
    el.classList.remove('active');
    void el.offsetWidth;
    if (window.__revealObserver) window.__revealObserver.observe(el);
  });
}
document.querySelectorAll('[data-route]').forEach(el => {
  el.addEventListener('click', (e) => { e.preventDefault(); setRoute(el.dataset.route); });
});
window.addEventListener('popstate', () => setRoute((location.hash || '#home').slice(1), false));

/* marquee */
const communities = [
  { name: 'Community One', members: '15.0K', icon: 'https://cdn.discordapp.com/embed/avatars/0.png' },
  { name: 'Community Two', members: '12.0K', icon: 'https://cdn.discordapp.com/embed/avatars/1.png' },
  { name: 'Community Three', members: '10.0K', icon: 'https://cdn.discordapp.com/embed/avatars/2.png' },
  { name: 'Community Four', members: '8.0K', icon: 'https://cdn.discordapp.com/embed/avatars/3.png' },
  { name: 'Community Five', members: '6.0K', icon: 'https://cdn.discordapp.com/embed/avatars/4.png' }
];
const track = document.getElementById('marquee-track');
if (track) {
  const cardHTML = (c) => `<div class="server-card"><img src="${c.icon}" class="server-avatar" loading="lazy"><div><p class="server-name">${c.name}</p><p class="server-members">${c.members} MEMBERS</p></div></div>`;
  track.innerHTML = communities.map(cardHTML).join('') + communities.map(cardHTML).join('');
}

/* feature tabs */
document.querySelectorAll('.subnav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.sub;
    document.querySelectorAll('.subnav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#feature-panels .subpanel').forEach(p => p.classList.toggle('active', p.dataset.panel === target));
  });
});

/* docs */
const COMMANDS = {
  moderation: {
    title: 'Moderation', desc: 'Bans, kicks, timeouts, warnings, channel controls and role management.',
    items: [
      { name: 'ban', slash: '/ban user:@user [reason]', prefix: '?ban @user [reason]', desc: 'Ban a member from the server', tags: ['user','reason'] },
      { name: 'kick', slash: '/kick user:@user [reason]', prefix: '?kick @user [reason]', desc: 'Kick a member from the server', tags: ['user','reason'] },
      { name: 'mute', slash: '/mute user:@user duration:<d> [reason]', prefix: '?timeout @user [duration] [reason]', desc: 'Apply a timeout to a member', tags: ['user','duration','reason'] },
      { name: 'unmute', slash: '/unmute user:@user [reason]', prefix: '?untimeout @user [reason]', desc: "Remove a member's timeout", tags: ['user','reason'] },
      { name: 'warn', slash: '/warn user:@user [reason]', prefix: '?warn @user [reason]', desc: 'Warn a member', tags: ['user','reason','clear','remove'] },
      { name: 'unban', slash: '/unban user:<id> [reason]', prefix: '?unban <id> [reason]', desc: 'Unban a user', tags: ['user','reason'] },
      { name: 'unbanall', slash: '/unbanall', prefix: '?unbanall', desc: 'Unban all banned users', tags: [] },
      { name: 'purge', slash: '/purge [type] [amount] [user] [keyword]', prefix: '?purge [type] [amount] [@user] [keyword]', desc: 'Bulk-delete messages', tags: ['type','amount','user','keyword'] },
      { name: 'purgebots', slash: '/purgebots', prefix: '?purgebots', desc: 'Delete recent bot messages', tags: [] },
      { name: 'lock', slash: '/lock [channel]', prefix: '?lock [#channel]', desc: 'Lock a channel from @everyone', tags: ['channel'] },
      { name: 'unlock', slash: '/unlock [channel]', prefix: '?unlock [#channel]', desc: 'Unlock a channel for @everyone', tags: ['channel'] },
      { name: 'lockall', slash: '/lockall', prefix: '?lockall', desc: 'Lock all text channels', tags: [] },
      { name: 'unlockall', slash: '/unlockall', prefix: '?unlockall', desc: 'Unlock all text channels', tags: [] },
      { name: 'hide', slash: '/hide [channel]', prefix: '?hide [#channel]', desc: 'Hide a channel', tags: ['channel'] },
      { name: 'unhide', slash: '/unhide [channel]', prefix: '?unhide [#channel]', desc: 'Unhide a channel', tags: ['channel'] },
      { name: 'hideall', slash: '/hideall', prefix: '?hideall', desc: 'Hide all text channels', tags: [] },
      { name: 'unhideall', slash: '/unhideall', prefix: '?unhideall', desc: 'Unhide all text channels', tags: [] },
      { name: 'role', slash: '/role user:@user role:@role', prefix: '?role @user @role', desc: 'Assign a role', tags: ['user','role'] },
      { name: 'rrole', slash: '/rrole user:@user role:@role', prefix: '?rrole @user @role', desc: 'Remove a role', tags: ['user','role'] },
      { name: 'nickname', slash: '/nickname user:@user [nickname]', prefix: '?nickname @user [nickname]', desc: 'Change nickname', tags: ['user','nickname'] },
      { name: 'list', slash: '/list type:<type> [role:@role]', prefix: '?list <type> [@role]', desc: 'List server information', tags: ['type','role'] },
      { name: 'steal', slash: '/steal [url:<url>]', prefix: '?steal [url]', desc: 'Add emoji or sticker from URL', tags: ['url'] }
    ]
  },
  automod: {
    title: 'Automod', desc: 'Automatic filters, whitelists and history.',
    items: [
      { name: 'automod', slash: '/automod setup|enable|disable|status|whitelist|unwhitelist', prefix: '?automod setup|enable|disable|status|whitelist|unwhitelist', desc: 'Manage automod protection', tags: ['setup','enable','disable','status'] },
      { name: 'amsetup', slash: '/amsetup', prefix: '?amsetup', desc: 'Open automod setup flow', tags: [] },
      { name: 'amfilter', slash: '/amfilter add|remove|show|reset', prefix: '?amfilter add|remove|show|reset', desc: 'Manage filtered words', tags: ['add','remove','show','reset'] },
      { name: 'amwhitelist', slash: '/amwhitelist user:@user', prefix: '?amwhitelist @user', desc: 'Exempt a user from automod', tags: ['user'] },
      { name: 'ammultiwhitelist', slash: '/ammultiwhitelist add|remove', prefix: '?ammultiwhitelist add|remove', desc: 'Whitelist multiple users', tags: ['add','remove'] },
      { name: 'amrolewl', slash: '/amrolewl role:@role', prefix: '?amrolewl @role', desc: 'Exempt a role', tags: ['role'] },
      { name: 'amchannelwl', slash: '/amchannelwl add|remove|show|reset', prefix: '?amchannelwl add|remove|show|reset', desc: 'Manage exempt channels', tags: ['add','remove','show','reset'] },
      { name: 'amhistory', slash: '/amhistory user:@user', prefix: '?amhistory @user', desc: 'View automod history', tags: ['user'] }
    ]
  },
  antinuke: {
    title: 'Antinuke', desc: 'Protection against destructive staff actions.',
    items: [
      { name: 'antinuke', slash: '/antinuke enable|disable|status|whitelist|unwhitelist', prefix: '?antinuke enable|disable|status|whitelist|unwhitelist', desc: 'Configure antinuke', tags: ['enable','disable','status','whitelist'] },
      { name: 'whitelist', slash: '/whitelist add|remove|show|reset', prefix: '?whitelist add|remove|show|reset', desc: 'Manage antinuke whitelist', tags: ['add','remove','show','reset'] },
      { name: 'multiwhitelist', slash: '/multiwhitelist add|remove', prefix: '?multiwhitelist add|remove', desc: 'Whitelist multiple users', tags: ['add','remove'] },
      { name: 'extraowner', slash: '/extraowner add|remove|show', prefix: '?extraowner add|remove|show', desc: 'Manage extra owners', tags: ['add','remove','show'] }
    ]
  },
  antiraid: {
    title: 'Anti Raid', desc: 'Join-flood protection (prefix-only).',
    items: [
      { name: 'antiraid', slash: 'Prefix only', prefix: '?antiraid enable|disable|status', desc: 'Manage anti-raid protection', tags: ['enable','disable','status'] },
      { name: 'arsetup', slash: 'Prefix only', prefix: '?arsetup', desc: 'Open anti-raid setup', tags: [] }
    ]
  },
  verification: {
    title: 'Verification', desc: 'Member verification (prefix-only).',
    items: [
      { name: 'verification', slash: 'Prefix only', prefix: '?verification setup|disable|status', desc: 'Manage verification', tags: ['setup','disable','status'] }
    ]
  },
  logging: {
    title: 'Logging', desc: 'Server event logging (prefix-only).',
    items: [
      { name: 'logging', slash: 'Prefix only', prefix: '?logging setup|enable|disable|status', desc: 'Manage logging', tags: ['setup','enable','disable','status'] }
    ]
  },
  utility: {
    title: 'Utility', desc: 'Lookups, info and quality-of-life tools.',
    items: [
      { name: 'stats', slash: '/stats', prefix: '?stats', desc: 'Show bot statistics', tags: [] },
      { name: 'snipe', slash: '/snipe', prefix: '?snipe', desc: 'Latest deleted message', tags: [] },
      { name: 'editsnipe', slash: '/editsnipe', prefix: '?editsnipe', desc: 'Latest edited message', tags: [] },
      { name: 'audit', slash: '/audit [count]', prefix: '?audit [count]', desc: 'View audit log entries', tags: ['count'] },
      { name: 'userinfo', slash: '/userinfo [user]', prefix: '?userinfo [@user]', desc: 'Detailed user info', tags: ['user'] },
      { name: 'afk', slash: '/afk [reason]', prefix: '?afk [reason]', desc: 'Set AFK status', tags: ['reason'] },
      { name: 'avatar', slash: '/avatar [user]', prefix: '?avatar [@user]', desc: 'View user avatar', tags: ['user'] },
      { name: 'banner', slash: '/banner [user]', prefix: '?banner [@user]', desc: 'View user banner', tags: ['user'] },
      { name: 'bots', slash: '/bots', prefix: '?bots', desc: 'List bots in server', tags: [] },
      { name: 'membercount', slash: '/membercount', prefix: '?membercount', desc: 'Member count breakdown', tags: [] },
      { name: 'channelinfo', slash: '/channelinfo [channel]', prefix: '?channelinfo [#channel]', desc: 'Channel info', tags: ['channel'] },
      { name: 'emojiinfo', slash: '/emojiinfo emoji:<emoji>', prefix: '?emojiinfo <emoji>', desc: 'Emoji info', tags: ['emoji'] },
      { name: 'roleinfo', slash: '/roleinfo role:@role', prefix: '?roleinfo @role', desc: 'Role info', tags: ['role'] },
      { name: 'newmembers', slash: '/newmembers [count]', prefix: '?newmembers [count]', desc: 'Recently joined members', tags: ['count'] },
      { name: 'color', slash: '/color hex:<hex>', prefix: '?color <hex>', desc: 'Preview hex color', tags: ['hex'] },
      { name: 'channels', slash: '/channels', prefix: '?channels', desc: 'List all channels', tags: [] },
      { name: 'serverinfo', slash: '/serverinfo', prefix: '?serverinfo', desc: 'Server info', tags: [] },
      { name: 'setprefix', slash: '/setprefix [prefix]', prefix: '?prefix [new_prefix]', desc: 'View or change prefix', tags: ['prefix'] },
      { name: 'jump', slash: '/jump message_id:<id> [channel]', prefix: '?jump <id> [#channel]', desc: 'Generate a jump link', tags: ['message_id','channel'] },
      { name: 'emojis', slash: '/emojis', prefix: '?emojis', desc: 'List server emojis', tags: [] }
    ]
  },
  information: {
    title: 'Information', desc: 'Help and bot info.',
    items: [
      { name: 'help', slash: '/help', prefix: '?help', desc: 'View all commands', tags: [] },
      { name: 'invite', slash: 'Prefix only', prefix: '?invite', desc: 'Get bot invite link', tags: [] },
      { name: 'ping', slash: 'Prefix only', prefix: '?ping', desc: 'Check latency', tags: [] },
      { name: 'uptime', slash: 'Prefix only', prefix: '?uptime', desc: 'Show bot uptime', tags: [] }
    ]
  },
  premium: {
    title: 'Premium', desc: 'Premium modules (prefix-only).',
    items: [
      { name: 'antialt', slash: 'Prefix only', prefix: '?antialt enable|disable|action', desc: 'Anti-alt protection', tags: ['enable','disable','action'] },
      { name: 'customize', slash: 'Prefix only', prefix: '?customize', desc: 'Customize bot appearance', tags: [] },
      { name: 'premium', slash: 'Prefix only', prefix: '?premium activate|enable|disable|check|grant|revoke|setbanner|resetbanner', desc: 'Manage premium', tags: ['activate','enable','disable','check','grant','revoke'] },
      { name: 'restore', slash: 'Prefix only', prefix: '?restore', desc: 'Restore server settings', tags: [] },
      { name: 'setavatar', slash: 'Prefix only', prefix: '?setavatar <url>', desc: 'Set custom avatar', tags: ['url'] },
      { name: 'setbanner', slash: 'Prefix only', prefix: '?setbanner <url>', desc: 'Set custom banner', tags: ['url'] }
    ]
  }
};

let currentCat = 'moderation';
let currentSyntax = 'slash';
let searchQuery = '';
const cmdListEl = document.getElementById('cmd-list');
const catTitleEl = document.getElementById('docs-cat-title');
const catDescEl = document.getElementById('docs-cat-desc');

function renderCommands() {
  if (!cmdListEl) return;
  const cat = COMMANDS[currentCat];
  if (!cat) return;
  if (catTitleEl) catTitleEl.textContent = cat.title;
  if (catDescEl) catDescEl.textContent = cat.desc;
  const q = searchQuery.trim().toLowerCase();
  const filtered = cat.items.filter(item => !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q));
  if (!filtered.length) {
    cmdListEl.innerHTML = `<div class="cmd-item"><div class="cmd-head"><div class="cmd-left"><span class="cmd-desc">No commands found.</span></div></div></div>`;
    return;
  }
  cmdListEl.innerHTML = filtered.map(item => {
    const syntax = currentSyntax === 'slash' ? item.slash : item.prefix;
    const tagsHTML = (item.tags && item.tags.length) ? `<div class="cmd-row">${item.tags.map(t => `<span class="cmd-tag">${t}</span>`).join('')}</div>` : '';
    return `<article class="cmd-item"><button class="cmd-head" type="button"><div class="cmd-left"><span class="cmd-name">${syntax}</span><span class="cmd-desc">${item.desc}</span></div><span class="cmd-chev">▾</span></button><div class="cmd-body"><p class="cmd-note">${item.desc}</p>${tagsHTML}</div></article>`;
  }).join('');
  cmdListEl.querySelectorAll('.cmd-head').forEach(btn => {
    btn.addEventListener('click', () => btn.closest('.cmd-item').classList.toggle('open'));
  });
}
document.querySelectorAll('.docs-cat').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.docs-cat').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;
    renderCommands();
  });
});
document.querySelectorAll('.docs-switch-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.docs-switch-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentSyntax = btn.dataset.syntax;
    renderCommands();
  });
});
const searchInput = document.getElementById('cmd-search');
if (searchInput) {
  searchInput.addEventListener('input', (e) => { searchQuery = e.target.value; renderCommands(); });
}
renderCommands();

/* legal tabs */
document.querySelectorAll('.legal-tabs .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.legal;
    document.querySelectorAll('.legal-tabs .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.legal-tabs .tab-panel').forEach(p => p.classList.toggle('active', p.dataset.legalPanel === target));
  });
});

/* reveal */
window.__revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      window.__revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => window.__revealObserver.observe(el));

/* aurora parallax */
const aurora = document.querySelector('.aurora');
if (aurora) {
  let raf = null;
  window.addEventListener('mousemove', (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const x = (e.clientX / window.innerWidth - 0.5) * 26;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      aurora.style.transform = `translate(${x}px, ${y}px)`;
      raf = null;
    });
  }, { passive: true });
}

/* boot */
document.addEventListener('DOMContentLoaded', () => {
  const initial = (location.hash || '#home').slice(1);
  setRoute(ROUTES.includes(initial) ? initial : 'home', false);
});