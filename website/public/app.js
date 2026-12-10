document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  // Client-side Portable Save JSON Validator (never uploads private save files)
  const fileInput = document.getElementById("save-file-input");
  const out = document.getElementById("save-validator-output");
  if (fileInput && out) {
    const fnv1a = (str) => {
      let h = 2166136261 >>> 0;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i) & 0xff;
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h >>> 0;
    };
    const REGIONS = [
      "The Ashen Village", "Crimson Bamboo Expanse", "The Sunken Shrine",
      "The Shattered Shogunate", "The Snowbound Pass", "Thousand Lantern City",
      "Blood-Moon Battlefield", "Realm Beneath the Veil", "Palace of the Last Sun"
    ];
    fileInput.addEventListener("change", async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const text = await f.text();
      try {
        const parsed = JSON.parse(text);
        const pIdx = text.indexOf('"payload":');
        const bOpen = text.indexOf("{", pIdx);
        const bClose = text.lastIndexOf("}", text.lastIndexOf("}") - 1);
        const rawPayload = text.slice(bOpen, bClose + 1);
        const sumOk = fnv1a(rawPayload) === parsed.checksum;
        const p = parsed.payload;
        const mins = Math.floor((p.playtimeSec || 0) / 60);
        const secs = (p.playtimeSec || 0) % 60;
        const bosses = (p.bossesDefeated || []).filter(Boolean).length;
        out.textContent =
          `STATUS      : ${sumOk ? "VALIDATED (FNV-1A CHECKSUM MATCH)" : "CHECKSUM MISMATCH (TAMPERED OR MODIFIED)"}\n` +
          `VERSION     : KAGETSURU ${p.gameVersion} (Schema v${p.schemaVersion})\n` +
          `TIMESTAMP   : ${p.timestamp || "N/A"}\n` +
          `REGION      : ${REGIONS[p.region || 0] || "Unknown"}\n` +
          `PLAYTIME    : ${mins}m ${secs}s  |  DEATHS: ${p.deaths || 0}\n` +
          `KATANA      : Level ${p.katanaLevel || 1}  |  KOKU: ${p.koku || 0}\n` +
          `BOSSES      : ${bosses} / 6 Defeated`;
      } catch (err) {
        out.textContent = "ERROR: Not a valid KAGETSURU portable save JSON file.";
      }
    });
  }
});
