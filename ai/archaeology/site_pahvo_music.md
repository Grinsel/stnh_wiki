# Mysterious Melody

- **Type:** Archaeological site
- **ID:** `site_pahvo_music`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=site_pahvo_music](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=site_pahvo_music)

## Description

An alien spire emitting a beautiful lyrical sound.

## Stats

- **Stages:** 5
- **Max instances:** not limited in the data
- **Picture:** `sth_GFX_evt_pahvo_planet`
- **File:** `STH_general_dig_sites.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [The Crystal Spire](https://www.stnewhorizons.org/ai/events/STH_site_pahvo_music.1.md) (`STH_site_pahvo_music.1`) (difficulty 1, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [Rock Music](https://www.stnewhorizons.org/ai/events/STH_site_pahvo_music.2.md) (`STH_site_pahvo_music.2`) (difficulty 3, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [The Blues](https://www.stnewhorizons.org/ai/events/STH_site_pahvo_music.3.md) (`STH_site_pahvo_music.3`) (difficulty 4, icon `GFX_archaeology_runes_F3`)
- Stage 4: event [Pahvan Parley](https://www.stnewhorizons.org/ai/events/STH_site_pahvo_music.4.md) (`STH_site_pahvo_music.4`) (difficulty 5, icon `GFX_archaeology_runes_F4`)
- Stage 5: event [Crystalline Transmitter](https://www.stnewhorizons.org/ai/events/STH_site_pahvo_music.5.md) (`STH_site_pahvo_music.5`) (difficulty 6, icon `GFX_archaeology_runes_F4`)

## Weight (how likely the site is to spawn)

- Base priority: 0

## Visible (who can see the site)

- Default Site Visible Trigger: **yes**

## Allow (who may excavate)

- The leader exists
- **The leader:**
  - Leader Class: Scientist

## On roll failed (what happens on a failed excavation roll)

- **The source:**
  - **Standard Archaeological Site On Roll Failed:**
    - RANDOM EVENTS: Site Iconia Probe Random Events

---

[Archaeological sites index](https://www.stnewhorizons.org/ai/archaeology/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
