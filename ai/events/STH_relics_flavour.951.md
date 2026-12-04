# Dilithium Incubator

- **Type:** Event
- **ID:** `STH_relics_flavour.951`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.951](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.951)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Dilithium Incubator (text key `STH_relics_flavour.951.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dilithium_incubator` ([image](https://www.stnewhorizons.org/pictures/dilithium_incubator.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Overcharging the one of a kind Dilithium incubator is fraught with risk, however our scientists are confident that for a short period of time we can substantially boost the amount of Dilithium recrystallised by the device with only a minimal chance of failure.

## Options (1)

1. Overcharge the Incubator.

## Option 1 of 1: Overcharge the Incubator.

Button text key: `STH_relics_flavour.951.a`

### Effects

- Apply modifier **"Overcharged Dilithium Incubator"** for 365 days
- **Randomly choose one of:**
  - **9:**
  - **1:**
    - Trigger event [STH_relics_flavour.953](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.953.md) after 7 days

### Triggers events

- [Overcharge Instability](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.953.md) (`STH_relics_flavour.953`)

## Triggers (1)

Events this event fires:

- [Overcharge Instability](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.953.md) (`STH_relics_flavour.953`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Dilithium Incubator](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.951.md) (`STH_relics_flavour.951`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Dilithium Incubator](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.951.md) (`STH_relics_flavour.951`) <- **this event**
- depth 1: [Overcharge Instability](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.953.md) (`STH_relics_flavour.953`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
