# Faulty Signals over Iconia

- **Type:** Archaeological site
- **ID:** `site_iconia_probe`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=site_iconia_probe](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=site_iconia_probe)

## Description

The site of an ancient civilisation, above which a distress signal emanating from a stricken vessel can be heard.

## Stats

- **Stages:** 5
- **Max instances:** not limited in the data
- **Picture:** `GFX_evt_alien_planet`
- **File:** `STH_iconia_probe.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Investigation of Debris](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.1.md) (`STH_site_iconia_probe.1`) (difficulty 2, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [Log Jammed](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.2.md) (`STH_site_iconia_probe.2`) (difficulty 3, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [Faulty Systems](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.3.md) (`STH_site_iconia_probe.3`) (difficulty 4, icon `GFX_archaeology_runes_F3`)
- Stage 4: event [Gateways](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.4.md) (`STH_site_iconia_probe.4`) (difficulty 3, icon `GFX_archaeology_runes_F4`)
- Stage 5: event [Purge](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.5.md) (`STH_site_iconia_probe.5`) (difficulty 3, icon `GFX_archaeology_runes_F5`) - leads to: [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.6.md) (`STH_site_iconia_probe.6`), [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.7.md) (`STH_site_iconia_probe.7`), [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.8.md) (`STH_site_iconia_probe.8`)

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
