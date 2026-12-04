# Infiltrator Found

- **Type:** Event
- **ID:** `STH_dominion_flavour.1101`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1101](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Infiltrator Found (text key `STH_dominion_flavour.1101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Changeling infiltrator posing as \[From.GetName\] of the \[FromFrom.GetName\] has been revealed to be an imposter. The \[FromFrom.GetName\] authorities attempted to capture \[From.GetName\], but \[From.GetSheHe\] was killed in the process.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Trigger event [STH_dominion_flavour.1103](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1103.md) after 1 days

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_dominion_flavour.1101.a`

## Triggers (1)

Events this event fires:

- [Infiltrator Found](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1103.md) (`STH_dominion_flavour.1103`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Infiltrator Found](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1101.md) (`STH_dominion_flavour.1101`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Infiltrator Found](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1101.md) (`STH_dominion_flavour.1101`) <- **this event**
- depth 1: [Infiltrator Found](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1103.md) (`STH_dominion_flavour.1103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
