# Cardassia Pays the Price

- **Type:** Event
- **ID:** `STH_dominion_war.40`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.40](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** Cardassia Pays the Price (text key `STH_dominion_war.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `sth_GFX_evt_cardassiaDominion2` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion2.webp))
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Description

Dominion demands have become unbearable. Cardassian ships, soldiers and civilians are expended without hesitation while the Founders reserve victory for themselves.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"damar"* is set
    - **Modifier:**
      - `factor = 1000`
      - Is the ruler
  - Remember this globally as target *"selected_cardassian_leader"*

## Options (1)

1. This cannot continue.

## Option 1 of 1: This cannot continue.

Button text key: `STH_dominion_war.40.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
