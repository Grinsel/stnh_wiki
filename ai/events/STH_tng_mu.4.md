# Bajor joins the Alliance

- **Type:** Event
- **ID:** `STH_tng_mu.4`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.4](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** Bajor joins the Alliance (text key `STH_tng_mu.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Description

The Bajorans have now agreed to become the latest member of our grand alliance. They will join as a show of strength and a reminder to anyone that there is a new power in the Quadrant.

## Options (1)

1. Our power grows!

## Option 1 of 1: Our power grows!

Button text key: `STH_tng_mu.4.a`

### Effects

- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Bajor
    - Remove modifier **"Bajoran Resistance Cells"**
    - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
    - Remove modifier **"Occupation"**
    - Remove planet flag *"bajoran_resistance"*
    - Remove planet flag *"tng_bajor_occupation_start"*

## Triggered By (1)

Events that fire this event:

- [Join the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.3.md) (`STH_tng_mu.3`) - via option 2 "Join the Alliance."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Join the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.3.md) (`STH_tng_mu.3`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Join the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.3.md) (`STH_tng_mu.3`)
- depth 1: [Bajor joins the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.4.md) (`STH_tng_mu.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
