/**
 * Client-side EnergyPlus (.epw) Weather File Parser, Climate Analyzer & SVG Visualizer
 * Built for hamedsangin.cv/tools/epw-analyzer/ — zero dependencies.
 */
(function () {
  "use strict";

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const SECTORS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];

  // Realistic 12-month climate normals used to synthesize deterministic 8,760-hr sample datasets
  const PRESETS = {
    bolzano: {
      city: "Bolzano / Bozen",
      region: "South Tyrol",
      country: "ITA",
      lat: 46.498,
      lon: 11.355,
      tz: 1,
      elev: 262,
      source: "Alpine Valley Sample (8,760h)",
      meanT: [1.5, 4.3, 9.2, 13.4, 17.8, 21.5, 23.4, 22.8, 18.4, 12.8, 6.4, 2.0],
      diurnal: [7.8, 9.5, 11.4, 11.8, 12.2, 12.6, 13.0, 12.5, 11.4, 10.2, 8.2, 7.2],
      rh: [72, 66, 58, 57, 60, 58, 57, 60, 65, 72, 75, 75],
      ghiMonth: [47, 68, 116, 146, 175, 192, 198, 169, 125, 84, 50, 39],
      dniRatio: [0.68, 0.72, 0.75, 0.72, 0.74, 0.78, 0.82, 0.80, 0.76, 0.70, 0.64, 0.62],
      prevailDeg: 195,
      windMean: 1.9
    },
    turin: {
      city: "Torino / Turin",
      region: "Piedmont",
      country: "ITA",
      lat: 45.070,
      lon: 7.687,
      tz: 1,
      elev: 239,
      source: "Humid Subtropical Sample (8,760h)",
      meanT: [2.4, 4.8, 9.3, 13.0, 17.6, 21.6, 24.0, 23.4, 19.0, 13.4, 7.3, 3.1],
      diurnal: [7.2, 8.6, 10.0, 10.4, 10.6, 11.0, 11.4, 11.0, 10.0, 8.8, 7.4, 6.8],
      rh: [76, 71, 65, 65, 67, 64, 61, 64, 69, 76, 79, 78],
      ghiMonth: [49, 71, 118, 148, 180, 198, 206, 175, 128, 84, 51, 41],
      dniRatio: [0.64, 0.69, 0.73, 0.71, 0.73, 0.79, 0.84, 0.80, 0.75, 0.66, 0.60, 0.58],
      prevailDeg: 45,
      windMean: 2.1
    },
    tehran: {
      city: "Tehran (Mehrabad)",
      region: "Tehran",
      country: "IRN",
      lat: 35.689,
      lon: 51.389,
      tz: 3.5,
      elev: 1191,
      source: "Cold Semi-Arid BSk Sample (8,760h)",
      meanT: [3.8, 6.4, 11.4, 17.4, 23.0, 28.6, 31.4, 30.4, 26.0, 19.2, 11.6, 5.8],
      diurnal: [8.8, 9.8, 10.8, 11.6, 12.4, 13.4, 13.2, 13.0, 12.6, 11.4, 9.8, 8.6],
      rh: [62, 54, 46, 39, 32, 23, 22, 23, 26, 36, 49, 59],
      ghiMonth: [90, 112, 152, 184, 218, 240, 234, 216, 180, 138, 98, 82],
      dniRatio: [0.85, 0.88, 0.90, 0.94, 1.02, 1.12, 1.10, 1.08, 1.04, 0.96, 0.88, 0.84],
      prevailDeg: 270,
      windMean: 3.0
    },
    mashhad: {
      city: "Mashhad",
      region: "Khorasan Razavi",
      country: "IRN",
      lat: 36.260,
      lon: 59.616,
      tz: 3.5,
      elev: 999,
      source: "Steppe Semi-Arid Sample (8,760h)",
      meanT: [1.9, 4.4, 9.5, 15.6, 21.1, 26.2, 28.2, 26.6, 21.8, 15.2, 8.7, 3.6],
      diurnal: [10.4, 11.0, 11.6, 12.6, 13.8, 14.8, 14.6, 15.0, 15.2, 14.0, 12.2, 10.6],
      rh: [73, 68, 62, 54, 44, 31, 28, 29, 34, 46, 60, 70],
      ghiMonth: [88, 108, 146, 178, 218, 242, 238, 218, 180, 136, 96, 80],
      dniRatio: [0.82, 0.86, 0.88, 0.93, 1.04, 1.14, 1.14, 1.12, 1.06, 0.96, 0.86, 0.82],
      prevailDeg: 115,
      windMean: 2.6
    }
  };

  let currentDataset = null;

  // Deterministic pseudo-random generator for reproducible sample hourly weather
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function synthesizePreset(key) {
    const p = PRESETS[key] || PRESETS.bolzano;
    const rng = mulberry32(key.split("").reduce((acc, c) => acc * 31 + c.charCodeAt(0), 17));
    const records = [];
    let dayOfYear = 0;

    for (let m = 0; m < 12; m++) {
      const days = DAYS_IN_MONTH[m];
      const targetDailyGhiWh = (p.ghiMonth[m] * 1000) / days;
      const targetDailyDniWh = targetDailyGhiWh * p.dniRatio[m];
      const dayLen = 12 + 3.4 * Math.sin(((m - 2.5) / 12) * Math.PI * 2);
      const sunrise = 12 - dayLen / 2;
      const sunset = 12 + dayLen / 2;

      for (let d = 1; d <= days; d++) {
        dayOfYear++;
        const weatherWave = Math.sin((dayOfYear / 7.5) * Math.PI) * 2.4 + (rng() - 0.5) * 3.2;
        const cloudFactor = Math.max(0.28, Math.min(1.22, 0.92 + (rng() - 0.45) * 0.55));
        const dailyGhiShapeSum = (() => {
          let s = 0;
          for (let h = 1; h <= 24; h++) {
            if (h > sunrise && h < sunset) {
              s += Math.sin(((h - sunrise) / (sunset - sunrise)) * Math.PI);
            }
          }
          return s || 1;
        })();

        for (let h = 1; h <= 24; h++) {
          // Diurnal temp peaks near 15:00, trough near 05:00
          const diurnalWave = -Math.cos(((h - 4.5) / 24) * Math.PI * 2) * (p.diurnal[m] / 2);
          const dryBulb = +(p.meanT[m] + weatherWave + diurnalWave + (rng() - 0.5) * 0.7).toFixed(1);
          const rh = Math.max(10, Math.min(99, Math.round(p.rh[m] - diurnalWave * 2.1 + (rng() - 0.5) * 8)));

          let ghi = 0;
          let dni = 0;
          if (h > sunrise && h < sunset) {
            const shape = Math.sin(((h - sunrise) / (sunset - sunrise)) * Math.PI);
            ghi = Math.max(0, Math.round((targetDailyGhiWh * cloudFactor * shape) / dailyGhiShapeSum));
            dni = Math.max(0, Math.round((targetDailyDniWh * Math.pow(cloudFactor, 1.35) * shape) / dailyGhiShapeSum));
          }

          // Prevailing wind + secondary mountain/valley reversal at night
          const dirBase = h >= 10 && h <= 19 ? p.prevailDeg : (p.prevailDeg + 180) % 360;
          const windDir = Math.round((dirBase + (rng() - 0.5) * 95 + 360) % 360);
          const windSpd = Math.max(0, +(p.windMean * (0.45 + rng() * 1.15) * (h >= 12 && h <= 18 ? 1.25 : 0.8)).toFixed(1));

          records.push({ month: m + 1, day: d, hour: h, dryBulb, rh, ghi, dni, windDir, windSpd });
        }
      }
    }

    return {
      meta: {
        city: p.city,
        region: p.region,
        country: p.country,
        lat: p.lat,
        lon: p.lon,
        tz: p.tz,
        elev: p.elev,
        source: p.source,
        isSample: true
      },
      records
    };
  }

  function parseEPW(text, filename) {
    const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").filter((l) => l.trim().length > 0);
    if (lines.length < 100) {
      throw new Error("File is too short to be a valid EnergyPlus .epw weather file.");
    }

    const locParts = lines[0].split(",");
    const meta = {
      city: (locParts[1] || filename.replace(/\.epw$/i, "")).trim(),
      region: (locParts[2] || "").trim(),
      country: (locParts[3] || "").trim(),
      source: (locParts[4] || filename).trim(),
      wmo: (locParts[5] || "").trim(),
      lat: parseFloat(locParts[6]) || 0,
      lon: parseFloat(locParts[7]) || 0,
      tz: parseFloat(locParts[8]) || 0,
      elev: parseFloat(locParts[9]) || 0,
      isSample: false
    };

    const records = [];
    for (let i = 8; i < lines.length; i++) {
      const c = lines[i].split(",");
      if (c.length < 22) continue;
      const month = parseInt(c[1], 10);
      const day = parseInt(c[2], 10);
      const hour = parseInt(c[3], 10);
      if (!(month >= 1 && month <= 12)) continue;

      const rawDb = parseFloat(c[6]);
      const rawRh = parseFloat(c[8]);
      const rawGhi = parseFloat(c[13]);
      const rawDni = parseFloat(c[14]);
      const rawWdir = parseFloat(c[20]);
      const rawWspd = parseFloat(c[21]);

      records.push({
        month,
        day,
        hour,
        dryBulb: rawDb >= 99.9 ? null : rawDb,
        rh: rawRh >= 999 ? null : rawRh,
        ghi: rawGhi >= 9999 ? 0 : Math.max(0, rawGhi),
        dni: rawDni >= 9999 ? 0 : Math.max(0, rawDni),
        windDir: rawWdir >= 999 ? null : rawWdir,
        windSpd: rawWspd >= 999 ? null : Math.max(0, rawWspd)
      });
    }

    if (records.length < 720) {
      throw new Error("Could not parse hourly rows from this file. Please ensure it is a standard EnergyPlus .epw file.");
    }

    return { meta, records };
  }

  function analyzeClimate(dataset, hddBase, cddBase) {
    const monthly = Array.from({ length: 12 }, (_, idx) => ({
      month: MONTHS[idx],
      n: 0,
      sumT: 0,
      minT: Infinity,
      maxT: -Infinity,
      sumRh: 0,
      nRh: 0,
      ghiKwh: 0,
      dniKwh: 0,
      sumWind: 0,
      nWind: 0,
      days: new Map()
    }));

    const windSectors = Array.from({ length: 16 }, (_, i) => ({
      label: SECTORS[i],
      count: 0,
      sumSpd: 0
    }));
    let calmHours = 0;
    let validWindHours = 0;

    let annualSumT = 0;
    let annualCountT = 0;
    let annualMinT = Infinity;
    let annualMaxT = -Infinity;
    let annualGhi = 0;
    let annualDni = 0;

    for (const r of dataset.records) {
      const m = monthly[r.month - 1];
      if (!m) continue;
      if (r.dryBulb !== null) {
        m.n++;
        m.sumT += r.dryBulb;
        if (r.dryBulb < m.minT) m.minT = r.dryBulb;
        if (r.dryBulb > m.maxT) m.maxT = r.dryBulb;
        annualSumT += r.dryBulb;
        annualCountT++;
        if (r.dryBulb < annualMinT) annualMinT = r.dryBulb;
        if (r.dryBulb > annualMaxT) annualMaxT = r.dryBulb;

        const dKey = r.day;
        let dStat = m.days.get(dKey);
        if (!dStat) {
          dStat = { min: Infinity, max: -Infinity, sum: 0, n: 0 };
          m.days.set(dKey, dStat);
        }
        if (r.dryBulb < dStat.min) dStat.min = r.dryBulb;
        if (r.dryBulb > dStat.max) dStat.max = r.dryBulb;
        dStat.sum += r.dryBulb;
        dStat.n++;
      }
      if (r.rh !== null) {
        m.sumRh += r.rh;
        m.nRh++;
      }
      m.ghiKwh += r.ghi / 1000;
      m.dniKwh += r.dni / 1000;
      annualGhi += r.ghi / 1000;
      annualDni += r.dni / 1000;

      if (r.windSpd !== null) {
        m.sumWind += r.windSpd;
        m.nWind++;
        validWindHours++;
        if (r.windSpd < 0.5) {
          calmHours++;
        } else if (r.windDir !== null) {
          const sIdx = Math.floor(((r.windDir + 11.25) % 360) / 22.5) % 16;
          windSectors[sIdx].count++;
          windSectors[sIdx].sumSpd += r.windSpd;
        }
      }
    }

    let totalHDD = 0;
    let totalCDD = 0;
    let sumDiurnal = 0;
    let dayCount = 0;

    const monthlySummary = monthly.map((m) => {
      let mDiurnalSum = 0;
      let mDayCount = 0;
      for (const d of m.days.values()) {
        if (d.n > 0) {
          const dMean = d.sum / d.n;
          if (dMean < hddBase) totalHDD += hddBase - dMean;
          if (dMean > cddBase) totalCDD += dMean - cddBase;
          mDiurnalSum += d.max - d.min;
          mDayCount++;
          sumDiurnal += d.max - d.min;
          dayCount++;
        }
      }
      return {
        month: m.month,
        meanT: m.n ? +(m.sumT / m.n).toFixed(1) : 0,
        minT: m.minT < Infinity ? +m.minT.toFixed(1) : 0,
        maxT: m.maxT > -Infinity ? +m.maxT.toFixed(1) : 0,
        diurnal: mDayCount ? +(mDiurnalSum / mDayCount).toFixed(1) : 0,
        rh: m.nRh ? Math.round(m.sumRh / m.nRh) : 0,
        ghi: Math.round(m.ghiKwh),
        dni: Math.round(m.dniKwh),
        wind: m.nWind ? +(m.sumWind / m.nWind).toFixed(1) : 0
      };
    });

    // ASHRAE 55 Adaptive Comfort (80% acceptability: T_comf = 0.31*T_pma + 17.8 +/- 3.5 C)
    let comfortHours = 0;
    let heatingHours = 0;
    let coolingHours = 0;
    for (const r of dataset.records) {
      if (r.dryBulb === null) continue;
      const mMean = monthlySummary[r.month - 1].meanT;
      const tPma = Math.max(10, Math.min(33.5, mMean));
      const tComf = 0.31 * tPma + 17.8;
      if (r.dryBulb >= tComf - 3.5 && r.dryBulb <= tComf + 3.5) {
        comfortHours++;
      } else if (r.dryBulb < tComf - 3.5) {
        heatingHours++;
      } else {
        coolingHours++;
      }
    }

    return {
      meta: dataset.meta,
      annualMeanT: annualCountT ? +(annualSumT / annualCountT).toFixed(1) : 0,
      annualMinT: annualMinT < Infinity ? +annualMinT.toFixed(1) : 0,
      annualMaxT: annualMaxT > -Infinity ? +annualMaxT.toFixed(1) : 0,
      meanDiurnal: dayCount ? +(sumDiurnal / dayCount).toFixed(1) : 0,
      annualGhi: Math.round(annualGhi),
      annualDni: Math.round(annualDni),
      hdd: Math.round(totalHDD),
      cdd: Math.round(totalCDD),
      comfortPct: annualCountT ? Math.round((comfortHours / annualCountT) * 100) : 0,
      heatingPct: annualCountT ? Math.round((heatingHours / annualCountT) * 100) : 0,
      coolingPct: annualCountT ? Math.round((coolingHours / annualCountT) * 100) : 0,
      calmPct: validWindHours ? Math.round((calmHours / validWindHours) * 100) : 0,
      windSectors: windSectors.map((s) => ({
        label: s.label,
        pct: validWindHours ? +((s.count / validWindHours) * 100).toFixed(1) : 0,
        meanSpd: s.count ? +(s.sumSpd / s.count).toFixed(1) : 0
      })),
      monthly: monthlySummary
    };
  }

  function renderTemperatureChart(summary) {
    const el = document.getElementById("temp-chart");
    if (!el) return;
    const W = 680;
    const H = 260;
    const pad = { top: 20, right: 18, bottom: 32, left: 42 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const minVal = Math.floor(Math.min(...summary.monthly.map((m) => m.minT), 0) / 5) * 5;
    const maxVal = Math.ceil(Math.max(...summary.monthly.map((m) => m.maxT), 35) / 5) * 5;
    const range = Math.max(10, maxVal - minVal);

    const x = (i) => pad.left + (i + 0.5) * (cw / 12);
    const y = (t) => pad.top + ((maxVal - t) / range) * ch;

    const gridLines = [];
    for (let t = minVal; t <= maxVal; t += 10) {
      const yy = y(t);
      gridLines.push(
        `<line x1="${pad.left}" y1="${yy.toFixed(1)}" x2="${W - pad.right}" y2="${yy.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>` +
          `<text x="${pad.left - 8}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-family="var(--font-mono)">${t}°</text>`
      );
    }

    // Comfort zone band (18 - 26 C)
    const cyTop = y(Math.min(maxVal, 26));
    const cyBot = y(Math.max(minVal, 18));
    const comfortRect = `<rect x="${pad.left}" y="${cyTop.toFixed(1)}" width="${cw}" height="${Math.max(0, cyBot - cyTop).toFixed(1)}" fill="var(--warm-soft)" opacity="0.65"/>`;

    // Min-max polygon
    const upperPts = summary.monthly.map((m, i) => `${x(i).toFixed(1)},${y(m.maxT).toFixed(1)}`);
    const lowerPts = summary.monthly
      .slice()
      .reverse()
      .map((m, rIdx) => `${x(11 - rIdx).toFixed(1)},${y(m.minT).toFixed(1)}`);
    const envelopePath = `<polygon points="${upperPts.concat(lowerPts).join(" ")}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-opacity="0.35" stroke-width="1"/>`;

    // Mean temperature polyline + dots
    const meanLine = summary.monthly.map((m, i) => `${x(i).toFixed(1)},${y(m.meanT).toFixed(1)}`).join(" ");
    const dots = summary.monthly
      .map((m, i) => {
        const cx = x(i).toFixed(1);
        const cy = y(m.meanT).toFixed(1);
        return (
          `<circle cx="${cx}" cy="${cy}" r="3.6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5">` +
          `<title>${m.month}: Mean ${m.meanT}°C (Min ${m.minT}°C / Max ${m.maxT}°C · Diurnal ΔT ${m.diurnal}°C)</title></circle>` +
          `<text x="${cx}" y="${H - 10}" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="var(--font-mono)">${m.month}</text>`
        );
      })
      .join("");

    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly Dry-Bulb Temperature Chart">
      ${gridLines.join("")}
      ${comfortRect}
      ${envelopePath}
      <polyline points="${meanLine}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots}
    </svg>`;
  }

  function renderSolarChart(summary) {
    const el = document.getElementById("solar-chart");
    if (!el) return;
    const W = 420;
    const H = 235;
    const pad = { top: 18, right: 12, bottom: 30, left: 38 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const maxVal = Math.ceil(Math.max(...summary.monthly.map((m) => Math.max(m.ghi, m.dni)), 100) / 50) * 50;
    const y = (v) => pad.top + ((maxVal - v) / maxVal) * ch;
    const groupW = cw / 12;
    const barW = Math.max(5, groupW * 0.34);

    const grid = [0, 0.25, 0.5, 0.75, 1]
      .map((f) => {
        const v = Math.round(maxVal * f);
        const yy = y(v);
        return (
          `<line x1="${pad.left}" y1="${yy.toFixed(1)}" x2="${W - pad.right}" y2="${yy.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>` +
          `<text x="${pad.left - 6}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end" fill="var(--ink-muted)" font-size="9.5" font-family="var(--font-mono)">${v}</text>`
        );
      })
      .join("");

    const bars = summary.monthly
      .map((m, i) => {
        const gx = pad.left + i * groupW + groupW * 0.14;
        const hGhi = ch - (y(m.ghi) - pad.top);
        const hDni = ch - (y(m.dni) - pad.top);
        const cx = pad.left + (i + 0.5) * groupW;
        return (
          `<rect x="${gx.toFixed(1)}" y="${y(m.ghi).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, hGhi).toFixed(1)}" rx="1.5" fill="var(--warm)"><title>${m.month} GHI: ${m.ghi} kWh/m²</title></rect>` +
          `<rect x="${(gx + barW + 1.5).toFixed(1)}" y="${y(m.dni).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, hDni).toFixed(1)}" rx="1.5" fill="var(--accent)" opacity="0.82"><title>${m.month} DNI: ${m.dni} kWh/m²</title></rect>` +
          `<text x="${cx.toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5" font-family="var(--font-mono)">${m.month[0]}</text>`
        );
      })
      .join("");

    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly GHI and DNI Solar Irradiation Chart">
      ${grid}
      ${bars}
    </svg>`;
  }

  function renderWindRose(summary) {
    const el = document.getElementById("wind-rose");
    const calmEl = document.getElementById("wind-calm-hint");
    if (!el) return;
    if (calmEl) calmEl.textContent = `Calm (<0.5 m/s): ${summary.calmPct}%`;

    const size = 235;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = 86;
    const maxPct = Math.max(...summary.windSectors.map((s) => s.pct), 8);

    const rings = [0.33, 0.66, 1]
      .map(
        (f) =>
          `<circle cx="${cx}" cy="${cy}" r="${(maxR * f).toFixed(1)}" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="${f < 1 ? "2 3" : "none"}"/>`
      )
      .join("");

    const axes = [0, 45, 90, 135]
      .map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = cx + Math.sin(rad) * maxR;
        const y1 = cy - Math.cos(rad) * maxR;
        const x2 = cx - Math.sin(rad) * maxR;
        const y2 = cy + Math.cos(rad) * maxR;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>`;
      })
      .join("");

    const petals = summary.windSectors
      .map((s, idx) => {
        if (s.pct <= 0) return "";
        const r = (s.pct / maxPct) * maxR;
        const centerDeg = idx * 22.5;
        const a1 = ((centerDeg - 9.5) * Math.PI) / 180;
        const a2 = ((centerDeg + 9.5) * Math.PI) / 180;
        const x1 = cx + Math.sin(a1) * r;
        const y1 = cy - Math.cos(a1) * r;
        const x2 = cx + Math.sin(a2) * r;
        const y2 = cy - Math.cos(a2) * r;
        const fill = s.meanSpd >= 3.5 ? "var(--warm)" : "var(--accent)";
        return `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" fill-opacity="0.72" stroke="var(--surface)" stroke-width="0.9"><title>${s.label}: ${s.pct}% of hours · Mean ${s.meanSpd} m/s</title></path>`;
      })
      .join("");

    const labels = [
      { t: "N", x: cx, y: cy - maxR - 9 },
      { t: "E", x: cx + maxR + 11, y: cy + 4 },
      { t: "S", x: cx, y: cy + maxR + 15 },
      { t: "W", x: cx - maxR - 11, y: cy + 4 }
    ]
      .map(
        (l) =>
          `<text x="${l.x}" y="${l.y}" text-anchor="middle" fill="var(--ink-secondary)" font-size="10.5" font-weight="600" font-family="var(--font-mono)">${l.t}</text>`
      )
      .join("");

    el.innerHTML = `<svg viewBox="0 0 ${size} ${size}" style="max-width:255px; margin-inline:auto;" role="img" aria-label="16-Sector Wind Rose">
      ${rings}
      ${axes}
      ${petals}
      <circle cx="${cx}" cy="${cy}" r="3" fill="var(--surface)" stroke="var(--ink-muted)" stroke-width="1"/>
      ${labels}
    </svg>`;
  }

  function renderAll() {
    if (!currentDataset) return;
    const hddBase = parseFloat(document.getElementById("hdd-base").value) || 18;
    const cddBase = parseFloat(document.getElementById("cdd-base").value) || 22;
    const summary = analyzeClimate(currentDataset, hddBase, cddBase);

    // Station Meta
    const metaEl = document.getElementById("station-meta");
    const sourceTag = document.getElementById("epw-source-tag");
    if (sourceTag) sourceTag.textContent = summary.meta.isSample ? "Sample 8,760h" : "Uploaded .epw";
    if (metaEl) {
      metaEl.innerHTML = `
        <div><strong>${summary.meta.city}</strong>${summary.meta.country ? `, ${summary.meta.country}` : ""}</div>
        <div class="panel-hint">${summary.meta.lat.toFixed(3)}° N, ${summary.meta.lon.toFixed(3)}° E · Elev. ${Math.round(summary.meta.elev)} m</div>
        <div class="panel-hint">Source: ${summary.meta.source} · ${currentDataset.records.length.toLocaleString()} hrs</div>
      `;
    }

    // KPIs
    const kpiEl = document.getElementById("epw-kpis");
    if (kpiEl) {
      kpiEl.innerHTML = `
        <div class="kpi-card">
          <span class="kpi-label">Mean Annual Temp</span>
          <span class="kpi-value">${summary.annualMeanT} °C</span>
          <span class="kpi-sub">Min ${summary.annualMinT}° / Max ${summary.annualMaxT}° · ΔT ${summary.meanDiurnal}°C</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Annual Solar (GHI)</span>
          <span class="kpi-value kpi-value--warm">${summary.annualGhi.toLocaleString()}</span>
          <span class="kpi-sub">kWh/m²/yr · DNI ${summary.annualDni.toLocaleString()}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Degree Days</span>
          <span class="kpi-value">${summary.hdd.toLocaleString()} <span style="font-size:0.75em;color:var(--ink-muted);">/</span> ${summary.cdd.toLocaleString()}</span>
          <span class="kpi-sub">HDD (${hddBase}°) / CDD (${cddBase}°)</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Adaptive Comfort</span>
          <span class="kpi-value kpi-value--accent">${summary.comfortPct}%</span>
          <span class="kpi-sub">ASHRAE 55 (Cool ${summary.coolingPct}% · Heat ${summary.heatingPct}%)</span>
        </div>
      `;
    }

    // Passive & PCM Diagnosis
    const diagEl = document.getElementById("climate-diagnosis");
    if (diagEl) {
      const pcmFit =
        summary.meanDiurnal >= 11
          ? `Strong diurnal swing (${summary.meanDiurnal} °C) makes this climate highly favorable for Phase Change Material (PCM) thermal mass and night-flush ventilation.`
          : `Moderate diurnal swing (${summary.meanDiurnal} °C) favors high-performance glazing, seasonal shading, and selective PCM integration paired with mechanical night purge.`;
      const balance =
        summary.hdd > summary.cdd * 2.2
          ? "Heating-dominated envelope priority (airtightness, winter solar gain, high insulation)."
          : summary.cdd > summary.hdd * 1.1
          ? "Cooling-dominated priority (adaptive exterior shading, low-SHGC glazing, green/cool roofs)."
          : "Mixed heating & cooling climate — multi-objective shading, BIPV, and dynamic envelopes offer the highest annual savings.";
      diagEl.textContent = `${balance} ${pcmFit}`;
    }

    // Charts
    renderTemperatureChart(summary);
    renderSolarChart(summary);
    renderWindRose(summary);

    // Table
    const tbody = document.querySelector("#monthly-table tbody");
    if (tbody) {
      tbody.innerHTML = summary.monthly
        .map(
          (m) => `
          <tr>
            <td>${m.month}</td>
            <td>${m.meanT}</td>
            <td>${m.minT} / ${m.maxT}</td>
            <td>${m.diurnal} °C</td>
            <td>${m.rh}%</td>
            <td>${m.ghi}</td>
            <td>${m.dni}</td>
            <td>${m.wind}</td>
          </tr>`
        )
        .join("");
    }

    // Wire Export buttons to latest summary
    window.__EPW_SUMMARY__ = summary;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("hs-theme", next); } catch (_) {}
      });
    }

    // Presets
    const presetBtns = document.querySelectorAll("#epw-presets .preset-btn");
    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        presetBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        currentDataset = synthesizePreset(btn.dataset.preset);
        const status = document.getElementById("epw-status");
        if (status) status.textContent = `Loaded ${currentDataset.meta.city} sample (8,760 hourly rows).`;
        renderAll();
      });
    });

    // File upload & drag/drop
    const fileInput = document.getElementById("epw-file-input");
    const dropzone = document.getElementById("epw-dropzone");
    const statusEl = document.getElementById("epw-status");

    function handleFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          currentDataset = parseEPW(String(reader.result || ""), file.name);
          presetBtns.forEach((b) => b.classList.remove("is-active"));
          if (statusEl) statusEl.textContent = `Parsed ${file.name} (${currentDataset.records.length.toLocaleString()} hourly records).`;
          renderAll();
        } catch (err) {
          if (statusEl) statusEl.textContent = err.message || "Could not parse EPW file.";
        }
      };
      reader.readAsText(file);
    }

    if (fileInput) {
      fileInput.addEventListener("change", (e) => handleFile(e.target.files[0]));
    }
    if (dropzone) {
      dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
      });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
      dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
        if (e.dataTransfer && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
      });
    }

    // Degree-day sliders
    const hddSlider = document.getElementById("hdd-base");
    const cddSlider = document.getElementById("cdd-base");
    if (hddSlider) {
      hddSlider.addEventListener("input", () => {
        document.getElementById("hdd-base-val").textContent = `${parseFloat(hddSlider.value).toFixed(1)} °C`;
        renderAll();
      });
    }
    if (cddSlider) {
      cddSlider.addEventListener("input", () => {
        document.getElementById("cdd-base-val").textContent = `${parseFloat(cddSlider.value).toFixed(1)} °C`;
        renderAll();
      });
    }

    // Exports
    const csvBtn = document.getElementById("export-csv-btn");
    if (csvBtn) {
      csvBtn.addEventListener("click", () => {
        const s = window.__EPW_SUMMARY__;
        if (!s) return;
        const header = "Month,Mean_C,Min_C,Max_C,Diurnal_Delta_C,RH_Pct,GHI_kWh_m2,DNI_kWh_m2,Wind_m_s";
        const rows = s.monthly.map((m) => [m.month, m.meanT, m.minT, m.maxT, m.diurnal, m.rh, m.ghi, m.dni, m.wind].join(","));
        const slug = s.meta.city.toLowerCase().replace(/[^a-z0-9]+/g, "_");
        downloadFile(`${slug}_epw_summary.csv`, [header, ...rows].join("\n"), "text/csv;charset=utf-8");
      });
    }

    const jsonBtn = document.getElementById("export-json-btn");
    if (jsonBtn) {
      jsonBtn.addEventListener("click", () => {
        const s = window.__EPW_SUMMARY__;
        if (!s) return;
        const slug = s.meta.city.toLowerCase().replace(/[^a-z0-9]+/g, "_");
        downloadFile(`${slug}_epw_summary.json`, JSON.stringify(s, null, 2), "application/json");
      });
    }

    // Boot preset from ?preset= URL query param (defaults to Bolzano)
    let initialPreset = "bolzano";
    try {
      const q = (new URLSearchParams(window.location.search).get("preset") || "").toLowerCase();
      if (PRESETS[q]) initialPreset = q;
    } catch (_) {}
    presetBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.preset === initialPreset));
    currentDataset = synthesizePreset(initialPreset);
    const statusBoot = document.getElementById("epw-status");
    if (statusBoot) statusBoot.textContent = `Loaded ${currentDataset.meta.city} sample (8,760 hourly rows).`;
    renderAll();
  });
})();
