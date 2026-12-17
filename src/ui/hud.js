/**
 * KAGETSURO: Oath of the Last Sun (3D Production Release v3.0.0)
 * Agent 10: Dark-Fantasy Japanese UI, 3D-Backed Main Menu, HUD, Boss Bar,
 * Dialogue/Cutscene Cinema Overlay, Inventory/Forge, Quest Journal, Lore Archive,
 * Interactive World Map, Boss Practice, Save Manager, & Settings.
 */

import {
  REGIONS, BOSS_INFO, TALISMANS, RELICS, QUESTS, LORE_ENTRIES, ACHIEVEMENTS, CUTSCENES,
} from '../data/narrative.js';
import {
  GRAPHICS_PRESETS, RESOLUTIONS, DIFFICULTY_MODES, formatKeyCode,
} from '../core/config.js';
import { computeCompletionPercent, serializeSaveJson } from '../core/save.js';

export class UIController {
  constructor(callbacks) {
    this.cb = callbacks;
    this.activeModal = null; // null, 'inventory', 'map', 'journal', 'settings', 'saves', 'archive', 'pause'
    this.cutsceneState = null;
    this.dialogueState = null;
    this.remappingKey = null;

    this.el = {
      menu: document.getElementById('main-menu'),
      hud: document.getElementById('hud'),
      hpFill: document.getElementById('hp-fill'),
      hpText: document.getElementById('hp-text'),
      spFill: document.getElementById('sp-fill'),
      spText: document.getElementById('sp-text'),
      healCount: document.getElementById('heal-count'),
      kokuCount: document.getElementById('koku-count'),
      katanaLv: document.getElementById('katana-lv'),
      regionBanner: document.getElementById('region-banner'),
      regionBannerTitle: document.getElementById('region-banner-title'),
      regionBannerSub: document.getElementById('region-banner-sub'),
      regionMini: document.getElementById('region-mini'),
      objectiveText: document.getElementById('objective-text'),
      interactPrompt: document.getElementById('interact-prompt'),
      bossBar: document.getElementById('boss-bar'),
      bossName: document.getElementById('boss-name'),
      bossTitle: document.getElementById('boss-title'),
      bossHpFill: document.getElementById('boss-hp-fill'),
      bossStaggerFill: document.getElementById('boss-stagger-fill'),
      bossPhaseBadge: document.getElementById('boss-phase-badge'),
      fpsOverlay: document.getElementById('fps-overlay'),
      lockReticle: document.getElementById('lock-reticle'),
      floatingLayer: document.getElementById('floating-layer'),
      toast: document.getElementById('toast-banner'),
      modalBackdrop: document.getElementById('modal-backdrop'),
      modalTitle: document.getElementById('modal-title'),
      modalBody: document.getElementById('modal-body'),
      cinemaOverlay: document.getElementById('cinema-overlay'),
      cinemaTitle: document.getElementById('cinema-title'),
      cinemaSpeaker: document.getElementById('cinema-speaker'),
      cinemaText: document.getElementById('cinema-text'),
      cinemaVoiceBadge: document.getElementById('cinema-voice-badge'),
      deathOverlay: document.getElementById('death-overlay'),
    };

    this._bindMenuButtons();
  }

  _bindMenuButtons() {
    const on = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };
    on('btn-new-game', () => this.cb.onNewGame());
    on('btn-continue', () => this.cb.onContinue());
    on('btn-load-menu', () => this.openModal('saves'));
    on('btn-boss-practice', () => this.openModal('boss_practice'));
    on('btn-dojo', () => this.cb.onOpenDojo && this.cb.onOpenDojo());
    on('btn-story-archive', () => this.openModal('archive'));
    on('btn-settings-menu', () => this.openModal('settings'));
    on('btn-modal-close', () => this.closeModal());
    on('btn-cinema-next', () => this.advanceCutscene());
    on('btn-cinema-replay', () => this.cb.onReplayVoice());
    on('btn-cinema-skip', () => this.finishCutscene());
    on('btn-respawn', () => this.cb.onRespawn());
  }

  showMainMenu(hasSave) {
    this.el.menu.classList.remove('hidden');
    this.el.hud.classList.add('hidden');
    this.el.deathOverlay.classList.add('hidden');
    const contBtn = document.getElementById('btn-continue');
    if (contBtn) contBtn.style.display = hasSave ? 'flex' : 'none';
  }

  hideMainMenu() {
    this.el.menu.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
  }

  showRegionBanner(regionId) {
    const r = REGIONS[regionId] || REGIONS[0];
    this.el.regionBannerTitle.textContent = r.name;
    this.el.regionBannerSub.textContent = `CHAPTER ${r.chapterNum} — ${r.subtitle}`;
    this.el.regionMini.textContent = `${r.name}`;
    this.el.regionBanner.classList.remove('hidden');
    this.el.regionBanner.classList.add('show');
    clearTimeout(this._bannerTimeout);
    this._bannerTimeout = setTimeout(() => {
      this.el.regionBanner.classList.remove('show');
    }, 3400);
  }

  showToast(msg, accent = '#e0b354') {
    this.el.toast.textContent = msg;
    this.el.toast.style.borderColor = accent;
    this.el.toast.classList.add('show');
    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => this.el.toast.classList.remove('show'), 3200);
  }

  spawnFloatingText(text, color = '#fff') {
    const d = document.createElement('div');
    d.className = 'float-dmg';
    d.textContent = text;
    d.style.color = color;
    d.style.left = `${48 + (Math.random() - 0.5) * 10}%`;
    d.style.top = `${42 + (Math.random() - 0.5) * 8}%`;
    this.el.floatingLayer.appendChild(d);
    setTimeout(() => d.remove(), 850);
  }

  updateHud(player, save, activeBoss, nearbyInteractable, perfStats, settings) {
    const hpPct = Math.max(0, Math.min(100, (player.hp / Math.max(1, player.maxHp)) * 100));
    const spPct = Math.max(0, Math.min(100, (player.spirit / Math.max(1, player.maxSpirit)) * 100));
    this.el.hpFill.style.width = `${hpPct}%`;
    this.el.hpText.textContent = `${Math.ceil(player.hp)} / ${player.maxHp}`;
    this.el.spFill.style.width = `${spPct}%`;
    this.el.spText.textContent = `${Math.floor(player.spirit)} / ${player.maxSpirit}`;
    this.el.healCount.textContent = `${player.healsLeft}/${player.maxHeals}`;
    this.el.kokuCount.textContent = `${player.koku}`;
    this.el.katanaLv.textContent = `Lv.${player.katanaLevel}`;

    // Objective tracker
    const bossesLeft = save.bossesDefeated.filter((b) => !b).length;
    if (save.storyComplete) {
      this.el.objectiveText.textContent = 'Dawn Achieved — Explore the Realm or Replay Bosses';
    } else if (activeBoss && activeBoss.alive) {
      this.el.objectiveText.textContent = `Defeat ${activeBoss.bossMeta?.name || 'Boss'}`;
    } else {
      const nextBossIdx = save.bossesDefeated.findIndex((b) => !b);
      const b = BOSS_INFO[nextBossIdx] || BOSS_INFO[5];
      this.el.objectiveText.textContent = `Solar Seals Remaining: ${bossesLeft} — Seek ${b.name} (${REGIONS[b.regionId].name})`;
    }

    // Interact prompt
    if (nearbyInteractable) {
      this.el.interactPrompt.textContent = `[${formatKeyCode(settings.keys.interact)}] ${nearbyInteractable.label}`;
      this.el.interactPrompt.classList.remove('hidden');
    } else {
      this.el.interactPrompt.classList.add('hidden');
    }

    // Boss bar
    if (activeBoss && activeBoss.alive) {
      this.el.bossBar.classList.remove('hidden');
      this.el.bossName.textContent = activeBoss.bossMeta?.name || 'GUARDIAN';
      this.el.bossTitle.textContent = activeBoss.bossMeta?.title || '';
      this.el.bossHpFill.style.width = `${Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100)}%`;
      this.el.bossStaggerFill.style.width = `${Math.min(100, (activeBoss.stagger / activeBoss.maxStagger) * 100)}%`;
      this.el.bossPhaseBadge.textContent = `PHASE ${activeBoss.phase}`;
    } else {
      this.el.bossBar.classList.add('hidden');
    }

    // Performance overlay
    if (settings.showFps && perfStats) {
      this.el.fpsOverlay.classList.remove('hidden');
      const presetName = GRAPHICS_PRESETS[settings.preset]?.name || 'MED';
      this.el.fpsOverlay.textContent = `${perfStats.fps} FPS | ${perfStats.frameMs.toFixed(1)} ms | ${perfStats.drawCalls} DC | ${Math.round(perfStats.triangles / 1000)}k tris | ${presetName}`;
    } else {
      this.el.fpsOverlay.classList.add('hidden');
    }
  }

  updateLockReticle(screenPos) {
    if (!screenPos) {
      this.el.lockReticle.classList.add('hidden');
      return;
    }
    this.el.lockReticle.classList.remove('hidden');
    this.el.lockReticle.style.left = `${screenPos.x}px`;
    this.el.lockReticle.style.top = `${screenPos.y}px`;
  }

  showDeathScreen(show) {
    this.el.deathOverlay.classList.toggle('hidden', !show);
  }

  // ---- CINEMATIC CUTSCENE & VOICE SUBTITLE SYSTEM ----
  startCutscene(cutsceneObj, hasVoice, onComplete) {
    this.cutsceneState = { cutscene: cutsceneObj, lineIdx: 0, onComplete, hasVoice };
    this.el.cinemaOverlay.classList.remove('hidden');
    this.el.cinemaTitle.textContent = `${cutsceneObj.title} — ${cutsceneObj.subtitle}`;
    this.el.cinemaVoiceBadge.textContent = hasVoice ? 'VOICED SCENE (R: Replay)' : 'SUBTITLED SCENE';
    this._renderCutsceneLine();
  }

  _renderCutsceneLine() {
    if (!this.cutsceneState) return;
    const line = this.cutsceneState.cutscene.lines[this.cutsceneState.lineIdx];
    if (!line) {
      this.finishCutscene();
      return;
    }
    this.el.cinemaSpeaker.textContent = line.speaker;
    this.el.cinemaText.textContent = line.text;
    const idxEl = document.getElementById('cinema-progress');
    if (idxEl) idxEl.textContent = `${this.cutsceneState.lineIdx + 1} / ${this.cutsceneState.cutscene.lines.length}`;
  }

  advanceCutscene() {
    if (!this.cutsceneState) return;
    this.cutsceneState.lineIdx++;
    if (this.cutsceneState.lineIdx >= this.cutsceneState.cutscene.lines.length) {
      this.finishCutscene();
    } else {
      this._renderCutsceneLine();
    }
  }

  finishCutscene() {
    if (!this.cutsceneState) return;
    const done = this.cutsceneState.onComplete;
    this.cutsceneState = null;
    this.el.cinemaOverlay.classList.add('hidden');
    this.cb.onStopVoice();
    if (done) done();
  }

  // ---- MODAL PANELS ----
  openModal(type) {
    this.activeModal = type;
    this.el.modalBackdrop.classList.remove('hidden');
    this.renderModal();
  }

  closeModal() {
    this.activeModal = null;
    this.remappingKey = null;
    this.el.modalBackdrop.classList.add('hidden');
  }

  renderModal() {
    if (!this.activeModal) return;
    const { save, settings, saveManager } = this.cb.getState();
    const body = this.el.modalBody;
    body.innerHTML = '';

    if (this.activeModal === 'inventory') {
      this.el.modalTitle.textContent = 'ARMORY, TALISMANS & RELICS';
      const forgeCost = save.katanaLevel * 120;
      const canUpgrade = save.katanaLevel < 4 && save.koku >= forgeCost;
      body.innerHTML = `
        <div class="modal-grid">
          <div class="panel-card">
            <h3>HOSHIKIRI KATANA (Level ${save.katanaLevel} / 4)</h3>
            <p class="muted">Forged in obsidian ash. Upgrading increases katana damage, stagger power, and spirit resonance.</p>
            <p>Koku Available: <strong class="gold">${save.koku}</strong></p>
            <button class="btn-primary" id="btn-upgrade-katana" ${canUpgrade ? '' : 'disabled'}>
              ${save.katanaLevel >= 4 ? 'MASTERWORK MAXED' : `TEMPER BLADE (${forgeCost} KOKU)`}
            </button>
          </div>
          <div class="panel-card">
            <h3>EQUIPPED TALISMANS</h3>
            <div class="list-stack" id="talisman-list"></div>
          </div>
          <div class="panel-card">
            <h3>RELICS RECOVERED (${save.relics.filter(Boolean).length} / ${RELICS.length})</h3>
            <div class="list-stack">
              ${RELICS.map((r, i) => `
                <div class="item-row ${save.relics[i] ? 'unlocked' : 'locked'}">
                  <span><strong>${save.relics[i] ? r.name : '???'}</strong><br><small>${save.relics[i] ? r.desc : `Hidden in ${REGIONS[r.regionId].name}`}</small></span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      const upBtn = document.getElementById('btn-upgrade-katana');
      if (upBtn) upBtn.onclick = () => { this.cb.onUpgradeKatana(); this.renderModal(); };

      const tList = document.getElementById('talisman-list');
      TALISMANS.forEach((t, i) => {
        const row = document.createElement('div');
        const unlocked = save.talismansUnlocked[i];
        const eq = save.talismansEquipped[i];
        row.className = `item-row ${unlocked ? 'unlocked' : 'locked'}`;
        row.innerHTML = `
          <div><strong>${t.name}</strong><br><small>${t.desc}</small></div>
          ${unlocked ? `<button class="btn-small ${eq ? 'active' : ''}">${eq ? 'EQUIPPED' : 'EQUIP'}</button>` : '<span class="muted">LOCKED</span>'}
        `;
        if (unlocked) {
          row.querySelector('button').onclick = () => {
            save.talismansEquipped[i] = !save.talismansEquipped[i];
            this.renderModal();
          };
        }
        tList.appendChild(row);
      });
    } else if (this.activeModal === 'map') {
      this.el.modalTitle.textContent = 'REALM OF KUROGANE — WORLD MAP & HOKORA FAST TRAVEL';
      body.innerHTML = `
        <p class="muted">Travel instantaneously to any Hokora Shrine across the nine regions of Utsushiyo and Yomi-no-Kage.</p>
        <div class="map-grid">
          ${REGIONS.map((r) => {
            const current = save.region === r.id;
            const bossDef = r.bossId >= 0 ? save.bossesDefeated[r.bossId] : null;
            return `
              <div class="map-node ${current ? 'current' : ''}">
                <div class="map-ch">CHAPTER ${r.chapterNum}</div>
                <h4>${r.name}</h4>
                <p class="muted">${r.subtitle}</p>
                ${r.bossId >= 0 ? `<div class="boss-tag ${bossDef ? 'done' : ''}">${bossDef ? 'SEAL CLEARED' : BOSS_INFO[r.bossId].name}</div>` : ''}
                <button class="btn-small" data-travel="${r.id}">${current ? 'CURRENT REGION' : 'FAST TRAVEL'}</button>
              </div>
            `;
          }).join('')}
        </div>
      `;
      body.querySelectorAll('[data-travel]').forEach((btn) => {
        btn.onclick = () => {
          const rid = Number(btn.getAttribute('data-travel'));
          this.closeModal();
          this.cb.onTravelRegion(rid);
        };
      });
    } else if (this.activeModal === 'journal') {
      this.el.modalTitle.textContent = 'QUEST JOURNAL, LORE CHRONICLES & OATHS';
      body.innerHTML = `
        <div class="modal-grid">
          <div class="panel-card">
            <h3>CHARACTER SIDE QUESTS (${save.questStage.filter((s) => s >= 2).length} / ${QUESTS.length})</h3>
            <div class="list-stack">
              ${QUESTS.map((q, i) => {
                const st = save.questStage[i] || 0;
                const label = st >= 2 ? 'COMPLETED' : st === 1 ? 'ACTIVE' : 'UNDISCOVERED';
                const desc = q.stages[Math.min(st, q.stages.length - 1)] || q.stages[0];
                return `<div class="item-row ${st > 0 ? 'unlocked' : ''}">
                  <div><strong>${q.title}</strong> <span class="badge">${label}</span><br><small>${q.giver} — ${desc}</small></div>
                </div>`;
              }).join('')}
            </div>
          </div>
          <div class="panel-card">
            <h3>LORE ARCHIVES (${save.loreUnlocked.filter(Boolean).length} / ${LORE_ENTRIES.length})</h3>
            <div class="list-stack scroll-pane">
              ${LORE_ENTRIES.map((l, i) => `
                <div class="item-row ${save.loreUnlocked[i] ? 'unlocked' : 'locked'}">
                  <div><strong>${save.loreUnlocked[i] ? l.title : 'UNREAD STELE'}</strong><br><small>${save.loreUnlocked[i] ? l.body : `Explore ${REGIONS[l.regionId].name}`}</small></div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="panel-card">
            <h3>ACHIEVEMENTS (${save.achievements.filter(Boolean).length} / ${ACHIEVEMENTS.length})</h3>
            <div class="list-stack scroll-pane">
              ${ACHIEVEMENTS.map((a, i) => `
                <div class="item-row ${save.achievements[i] ? 'unlocked' : 'locked'}">
                  <div><strong>${a.name}</strong><br><small>${a.desc}</small></div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (this.activeModal === 'archive') {
      this.el.modalTitle.textContent = 'CINEMATIC STORY ARCHIVE (18 CHAPTER SCENES)';
      body.innerHTML = `
        <p class="muted">Replay any major cinematic sequence with character voice acting and subtitles.</p>
        <div class="map-grid">
          ${CUTSCENES.map((cs, i) => `
            <div class="map-node">
              <div class="map-ch">CHAPTER ${cs.chapterNum}</div>
              <h4>${cs.title}</h4>
              <p class="muted">${cs.subtitle} (${cs.lines.length} lines)</p>
              <button class="btn-small" data-cs="${i}">WATCH SCENE</button>
            </div>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('[data-cs]').forEach((b) => {
        b.onclick = () => {
          const idx = Number(b.getAttribute('data-cs'));
          this.closeModal();
          this.cb.onPlayCutscene(idx);
        };
      });
    } else if (this.activeModal === 'boss_practice') {
      this.el.modalTitle.textContent = 'BOSS PRACTICE ARENA — SIX SOLAR GUARDIANS';
      body.innerHTML = `
        <p class="muted">Challenge any of the six uniquely modelled 3D bosses immediately in their signature arena.</p>
        <div class="map-grid">
          ${BOSS_INFO.map((b) => `
            <div class="map-node">
              <div class="map-ch">${REGIONS[b.regionId].name}</div>
              <h4>${b.name}</h4>
              <p class="muted">${b.title} — ${b.phases} Phases</p>
              <button class="btn-primary" data-boss="${b.id}">ENTER DUEL</button>
            </div>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('[data-boss]').forEach((btn) => {
        btn.onclick = () => {
          const bid = Number(btn.getAttribute('data-boss'));
          this.closeModal();
          this.cb.onStartBossPractice(bid);
        };
      });
    } else if (this.activeModal === 'saves') {
      this.el.modalTitle.textContent = 'SAVE MANAGEMENT (FNV-1A PORTABLE JSON v3 & v2 MIGRATION)';
      const slots = saveManager.listSlots();
      body.innerHTML = `
        <div class="list-stack">
          ${slots.map((s) => `
            <div class="item-row unlocked">
              <div>
                <strong>SLOT ${s.slot}</strong> ${s.occupied ? `— ${REGIONS[s.region].name} (${s.completion}% Complete)` : '— EMPTY'}<br>
                <small>${s.occupied ? `Saved ${s.timestamp} | Katana Lv.${s.katanaLevel}` : 'No save stored'}</small>
              </div>
              <div class="btn-row">
                <button class="btn-small" data-save="${s.slot}">SAVE</button>
                ${s.occupied ? `<button class="btn-small" data-load="${s.slot}">LOAD</button>` : ''}
                ${s.occupied ? `<button class="btn-small" data-export="${s.slot}">EXPORT JSON</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="panel-card" style="margin-top:14px;">
          <h3>IMPORT PORTABLE JSON SAVE (v2 OR v3)</h3>
          <textarea id="import-json-box" rows="4" placeholder="Paste exported KAGETSURO JSON save here..."></textarea>
          <button class="btn-primary" id="btn-import-json" style="margin-top:8px;">VERIFY CHECKSUM & IMPORT</button>
        </div>
      `;
      body.querySelectorAll('[data-save]').forEach((b) => {
        b.onclick = () => { this.cb.onSaveSlot(Number(b.dataset.save)); this.renderModal(); };
      });
      body.querySelectorAll('[data-load]').forEach((b) => {
        b.onclick = () => { this.closeModal(); this.cb.onLoadSlot(Number(b.dataset.load)); };
      });
      body.querySelectorAll('[data-export]').forEach((b) => {
        b.onclick = () => {
          const res = saveManager.loadSlot(Number(b.dataset.export));
          if (res.ok) {
            const json = serializeSaveJson(res.data);
            const blob = new Blob([json], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `kagetsuru_slot${b.dataset.export}.json`;
            a.click();
            URL.revokeObjectURL(url);
            this.showToast('Exported portable JSON save!');
          }
        };
      });
      const impBtn = document.getElementById('btn-import-json');
      if (impBtn) {
        impBtn.onclick = () => {
          const txt = document.getElementById('import-json-box').value;
          const ok = this.cb.onImportSaveJson(txt);
          if (ok) this.closeModal();
        };
      }
    } else if (this.activeModal === 'settings') {
      this.el.modalTitle.textContent = 'GRAPHICS, AUDIO, DIFFICULTY & CONTROLS';
      body.innerHTML = `
        <div class="modal-grid">
          <div class="panel-card">
            <h3>GRAPHICS & PERFORMANCE</h3>
            <label>Graphics Preset
              <select id="set-preset">
                ${Object.values(GRAPHICS_PRESETS).map((p) => `<option value="${p.id}" ${settings.preset === p.id ? 'selected' : ''}>${p.name} — ${p.desc}</option>`).join('')}
              </select>
            </label>
            <label>Render Scale: <span id="lbl-rscale">${Math.round(settings.renderScale * 100)}%</span>
              <input type="range" id="set-rscale" min="50" max="100" step="5" value="${Math.round(settings.renderScale * 100)}">
            </label>
            <label>FPS Limit
              <select id="set-fps">
                ${[30, 60, 120, 0].map((v) => `<option value="${v}" ${settings.fpsLimit === v ? 'selected' : ''}>${v === 0 ? 'Unlimited' : `${v} FPS`}</option>`).join('')}
              </select>
            </label>
            <label class="check-row"><input type="checkbox" id="set-shadows" ${settings.shadows ? 'checked' : ''}> Real-Time Shadows</label>
            <label class="check-row"><input type="checkbox" id="set-bloom" ${settings.bloom ? 'checked' : ''}> Atmospheric Bloom</label>
            <label class="check-row"><input type="checkbox" id="set-dynres" ${settings.dynamicResolution ? 'checked' : ''}> Dynamic Resolution Fallback (30 FPS Target)</label>
            <label class="check-row"><input type="checkbox" id="set-showfps" ${settings.showFps ? 'checked' : ''}> Show FPS & Performance Overlay</label>
          </div>
          <div class="panel-card">
            <h3>AUDIO, VOICE & CAMERA</h3>
            <label>Master Volume: ${settings.masterVol}%<input type="range" id="set-mvol" min="0" max="100" value="${settings.masterVol}"></label>
            <label>Music Volume: ${settings.musicVol}%<input type="range" id="set-musvol" min="0" max="100" value="${settings.musicVol}"></label>
            <label>Voice Acting Volume: ${settings.voiceVol}%<input type="range" id="set-vvol" min="0" max="100" value="${settings.voiceVol}"></label>
            <label>SFX Volume: ${settings.sfxVol}%<input type="range" id="set-sfxvol" min="0" max="100" value="${settings.sfxVol}"></label>
            <label>Camera Distance: ${settings.cameraDistance.toFixed(1)}m<input type="range" id="set-camdist" min="35" max="85" value="${Math.round(settings.cameraDistance * 10)}"></label>
            <label>Camera Shake: ${Math.round(settings.cameraShakeScale * 100)}%<input type="range" id="set-shake" min="0" max="100" value="${Math.round(settings.cameraShakeScale * 100)}"></label>
          </div>
          <div class="panel-card">
            <h3>DIFFICULTY & ACCESSIBILITY</h3>
            <label>Difficulty Mode
              <select id="set-diff">
                ${DIFFICULTY_MODES.map((d) => `<option value="${d.id}" ${settings.difficulty === d.id ? 'selected' : ''}>${d.name}</option>`).join('')}
              </select>
            </label>
            <label class="check-row"><input type="checkbox" id="set-timing" ${settings.timingAssist ? 'checked' : ''}> Deflection Timing Assist</label>
            <label class="check-row"><input type="checkbox" id="set-sub" ${settings.subtitles ? 'checked' : ''}> Show Voice Subtitles</label>
            <h4 style="margin-top:12px;">CONTROLS SUMMARY</h4>
            <p class="muted" style="font-size:12px;line-height:1.5;">
              WASD: Move | Shift: Sprint | Space: Jump | Mouse / Right-Drag: Camera |
              LMB / J: Light Combo | RMB / I: Heavy (Hold: Charged) | L: Deflect/Parry |
              K: Dodge/Dash | U: Spirit Wave | H: Heal | Q: Lock-On | E: Interact |
              Tab: Inventory | M: World Map | N: Journal | Esc: Pause
            </p>
          </div>
        </div>
      `;

      const bind = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
      bind('set-preset', 'change', (e) => { settings.applyPreset(Number(e.target.value)); this.cb.onSettingsChanged(); this.renderModal(); });
      bind('set-rscale', 'input', (e) => { settings.renderScale = Number(e.target.value) / 100; document.getElementById('lbl-rscale').textContent = `${e.target.value}%`; this.cb.onSettingsChanged(); });
      bind('set-fps', 'change', (e) => { settings.fpsLimit = Number(e.target.value); this.cb.onSettingsChanged(); });
      bind('set-shadows', 'change', (e) => { settings.shadows = e.target.checked; this.cb.onSettingsChanged(); });
      bind('set-bloom', 'change', (e) => { settings.bloom = e.target.checked; this.cb.onSettingsChanged(); });
      bind('set-dynres', 'change', (e) => { settings.dynamicResolution = e.target.checked; this.cb.onSettingsChanged(); });
      bind('set-showfps', 'change', (e) => { settings.showFps = e.target.checked; this.cb.onSettingsChanged(); });
      bind('set-mvol', 'input', (e) => { settings.masterVol = Number(e.target.value); this.cb.onSettingsChanged(); });
      bind('set-musvol', 'input', (e) => { settings.musicVol = Number(e.target.value); this.cb.onSettingsChanged(); });
      bind('set-vvol', 'input', (e) => { settings.voiceVol = Number(e.target.value); this.cb.onSettingsChanged(); });
      bind('set-sfxvol', 'input', (e) => { settings.sfxVol = Number(e.target.value); this.cb.onSettingsChanged(); });
      bind('set-camdist', 'input', (e) => { settings.cameraDistance = Number(e.target.value) / 10; this.cb.onSettingsChanged(); });
      bind('set-shake', 'input', (e) => { settings.cameraShakeScale = Number(e.target.value) / 100; this.cb.onSettingsChanged(); });
      bind('set-diff', 'change', (e) => { settings.applyDifficulty(Number(e.target.value)); this.cb.onSettingsChanged(); this.renderModal(); });
      bind('set-timing', 'change', (e) => { settings.timingAssist = e.target.checked; this.cb.onSettingsChanged(); });
      bind('set-sub', 'change', (e) => { settings.subtitles = e.target.checked; this.cb.onSettingsChanged(); });
    } else if (this.activeModal === 'pause') {
      this.el.modalTitle.textContent = 'PAUSED — KAGETSURO: OATH OF THE LAST SUN';
      body.innerHTML = `
        <div class="pause-stack">
          <button class="btn-primary" id="p-resume">RESUME PILGRIMAGE</button>
          <button class="btn-secondary" id="p-inv">INVENTORY & KATANA FORGE</button>
          <button class="btn-secondary" id="p-map">WORLD MAP & FAST TRAVEL</button>
          <button class="btn-secondary" id="p-journal">QUEST JOURNAL & LORE</button>
          <button class="btn-secondary" id="p-archive">STORY CINEMATIC ARCHIVE</button>
          <button class="btn-secondary" id="p-boss">BOSS PRACTICE ARENA</button>
          <button class="btn-secondary" id="p-saves">SAVE / LOAD / EXPORT</button>
          <button class="btn-secondary" id="p-settings">SETTINGS</button>
          <button class="btn-secondary" id="p-title">RETURN TO MAIN MENU</button>
        </div>
      `;
      const go = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };
      go('p-resume', () => this.closeModal());
      go('p-inv', () => this.openModal('inventory'));
      go('p-map', () => this.openModal('map'));
      go('p-journal', () => this.openModal('journal'));
      go('p-archive', () => this.openModal('archive'));
      go('p-boss', () => this.openModal('boss_practice'));
      go('p-saves', () => this.openModal('saves'));
      go('p-settings', () => this.openModal('settings'));
      go('p-title', () => { this.closeModal(); this.cb.onReturnToMenu(); });
    }
  }
}
