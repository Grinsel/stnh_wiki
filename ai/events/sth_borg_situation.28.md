# Assmilation Drive Complete

- **Type:** Event
- **ID:** `sth_borg_situation.28`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.28](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** Assmilation Drive Complete (text key `sth_borg_situation.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgAssimilation1` ([image](https://www.stnewhorizons.org/pictures/borgAssimilation1.webp))
- **Source file:** `STH_borg_situation_events.txt`

## Description

Our drones have completed the assimilation of all non-borg units on the targeted planet, resuming standard assimilation protocols.

## Options (1)

1. We Comply.

## Option 1 of 1: We Comply.

Button text key: `sth_borg_situation.28.a`

### Effects

- **For every owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Borg Assimilation Target Planet Situation
  - **The planet:**
    - Remove planet flag *"borg_assimilation_target_planet_situation"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Assimilation Protocols
  - Set Situation Approach: Resistance is Futile

## Triggered By (1)

Events that fire this event:

- [`sth_borg_situation.26`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.26.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`sth_borg_situation.26`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.26.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.26`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.26.md)
- depth 1: [`sth_borg_situation.27`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.27.md)
- depth 1: [Assmilation Drive Complete](https://www.stnewhorizons.org/ai/events/sth_borg_situation.28.md) (`sth_borg_situation.28`) <- **this event**
- depth 1: [`sth_borg_situation.29`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.29.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
