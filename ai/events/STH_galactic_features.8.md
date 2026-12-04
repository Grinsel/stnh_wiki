# Strange Readings

- **Type:** Event
- **ID:** `STH_galactic_features.8`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.8](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Strange Readings (text key `STH_galactic_features.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_doomsday_1` ([image](https://www.stnewhorizons.org/pictures/doomsday1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The alien weapon has been destroyed by the efforts of the \[destroyed_doomsday_country.GetName\], and a potential doomsday scenario averted for all the inhabited worlds in this sector of the galaxy.

While little remains of the weapon itself, a number of processed bundles of the various planets it had consumed have survived the battle, all of which have been claimed by the \[destroyed_doomsday_country.GetName\].

**Condition** (this text is used if):

- Country flag *"encounteredDoomsday"* is set

## Description variant 2 of 2

Our long range scans of the \[doomsdayMachineSystem.GetName\] system indicate a battle has taken place there. Elements of the \[destroyed_doomsday_country.GetName\] fleet were seen entering the system many days prior.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] has requested an official clarification from \[destroyed_doomsday_country.GetRulerTitle\] \[destroyed_doomsday_country.GetRulerName\]'s administration, however no response has been made so far.

**Condition** (this text is used if):

- **Not:** Country flag *"encounteredDoomsday"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"ignore_doomsday"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_galactic_features.8.a`

### Effects

- ***Behind the scenes:***

## Triggered By (1)

Events that fire this event:

- [Doomsday Averted](https://www.stnewhorizons.org/ai/events/STH_galactic_features.7.md) (`STH_galactic_features.7`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Doomsday Averted](https://www.stnewhorizons.org/ai/events/STH_galactic_features.7.md) (`STH_galactic_features.7`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Doomsday Averted](https://www.stnewhorizons.org/ai/events/STH_galactic_features.7.md) (`STH_galactic_features.7`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.8.md) (`STH_galactic_features.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
