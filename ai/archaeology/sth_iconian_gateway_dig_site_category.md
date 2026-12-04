# Gateways

- **Type:** Archaeological site
- **ID:** `sth_iconian_gateway_dig_site_category`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_iconian_gateway_dig_site_category](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_iconian_gateway_dig_site_category)

## Description

A faint energy signature is emanating from the surface of this world, which appears completely uninhabited. We should investigate more thoroughly.

## Stats

- **Stages:** 5
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_iconianGateway`
- **File:** `STH_general_dig_sites.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Collapsed Rocks](https://www.stnewhorizons.org/ai/events/sth_iconian_dig_site.1.md) (`sth_iconian_dig_site.1`) (difficulty 5, icon `GFX_archaeology_runes_B1`)
- Stage 2: event [Hidden Entrance](https://www.stnewhorizons.org/ai/events/sth_iconian_dig_site.2.md) (`sth_iconian_dig_site.2`) (difficulty 3, icon `GFX_archaeology_runes_B2`)
- Stage 3: event [Strange Device](https://www.stnewhorizons.org/ai/events/sth_iconian_dig_site.3.md) (`sth_iconian_dig_site.3`) (difficulty 9, icon `GFX_archaeology_runes_B3`)
- Stage 4: event [Underground Complex](https://www.stnewhorizons.org/ai/events/sth_iconian_dig_site.4.md) (`sth_iconian_dig_site.4`) (difficulty 4, icon `GFX_archaeology_runes_B4`)
- Stage 5: event [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_dig_site.5.md) (`sth_iconian_dig_site.5`) (difficulty 9, icon `GFX_archaeology_runes_B5`)

## Weight (how likely the site is to spawn)

- Base priority: 0
- **+100 priority**

Full definition (the summary above omits the conditions of some entries):

- `base = 0`
- **Modifier:**
  - `add = 100`
  - Is M Class: **yes**

## Visible (who can see the site)

- Default Site Visible Trigger: **yes**
- **Not:** Country flag *"undine_vanguard"* is set

## Allow (who may excavate)

- The leader exists
- **The leader:**
  - Leader Class: Scientist

## On roll failed (what happens on a failed excavation roll)

- **The source:**
  - **Standard Archaeological Site On Roll Failed:**
    - RANDOM EVENTS: Sth All Random Events

---

[Archaeological sites index](https://www.stnewhorizons.org/ai/archaeology/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
