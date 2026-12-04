# Overcharge Instability

- **Type:** Event
- **ID:** `STH_relics_flavour.953`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.953](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.953)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Overcharge Instability (text key `STH_relics_flavour.953.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dilithium_incubator` ([image](https://www.stnewhorizons.org/pictures/dilithium_incubator.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The overcharged Xahean Dilithium incubator has gone critical, resulting in a large explosion at the laboratory where the recrystallisation was taking place. This failure has utter destroyed the one-of-a-kind device.

## Options (1)

1. Disaster!

## Option 1 of 1: Disaster!

Button text key: `STH_relics_flavour.953.a`

### Effects

- **The owner:**
  - Remove Relic: Xahean Dilithium Incubator
  - **Give Specimen:**
    - Key: Ancient Dilithium Fragment

## Triggered By (1)

Events that fire this event:

- [Dilithium Incubator](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.951.md) (`STH_relics_flavour.951`) - via option 1 "Overcharge the Incubator."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Dilithium Incubator](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.951.md) (`STH_relics_flavour.951`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Dilithium Incubator](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.951.md) (`STH_relics_flavour.951`)
- depth 1: [Overcharge Instability](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.953.md) (`STH_relics_flavour.953`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
