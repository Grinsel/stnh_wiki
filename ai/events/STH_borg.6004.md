# Cube ready for deployment

- **Type:** Event
- **ID:** `STH_borg.6004`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6004](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Cube ready for deployment (text key `STH_borg.6004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

A Cube marks the pinnacle of Borg perfection, our drones have combined the imperfect designs of lesser ships to adapt and now service us and allowed for the construction of a new Borg Cube. Its construction brings us one step closer to perfection and to impart that perfection on others.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
    - Can Upgrade: **yes**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
    - Uses Naval Capacity: **yes**
  - **Effect:**
    - Transfer ownership to: The root scope
    - **Create a new ship:**
      - Random Existing Design: Cube
      - Name:
      - Graphical Culture: Borg 01
- **The newly created ship:**
  - Apply modifier **"Dedicated Named Vessel"**
  - **If the following is true:**
    - **The owner:**
      - Country flag *"enhanced_borg_bombardment"* is set
  - **Then do:**
    - **The fleet:**
      - Set Fleet Bombardment Stance: Colony Harvest Enhanced
  - **Otherwise:**
    - **The fleet:**
      - Set Fleet Bombardment Stance: Colony Harvest
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** Root.capital_scope
    - +100 Distance
    - Angle:

## Options (1)

1. They will adapt to service us.

## Option 1 of 1: They will adapt to service us.

Button text key: `STH_borg.6004.a`

## Triggered By (1)

Events that fire this event:

- [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md)
- depth 1: [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`)
- depth 2: [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)
- depth 3: [Cube ready for deployment](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) (`STH_borg.6004`) <- **this event**
- depth 2: [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`)
- depth 3: [`STH_borg.7050`](https://www.stnewhorizons.org/ai/events/STH_borg.7050.md)
- depth 3: [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
