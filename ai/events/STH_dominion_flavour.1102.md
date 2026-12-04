# Infiltrator Found

- **Type:** Event
- **ID:** `STH_dominion_flavour.1102`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1102](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Infiltrator Found (text key `STH_dominion_flavour.1102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_changelingFound1` ([image](https://www.stnewhorizons.org/pictures/changelingFound1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetName\] security forces have uncovered proof that \[From.GetName\] was in fact a Changeling imposter. Unfortunately, \[From.GetName\]'s double was able to escape before being captured.

No clues to the location of the original \[From.GetName\] have been found, and \[From.GetSheHe\] is presumed dead.

**Condition** (this text is used if):

- Country flag *"espionageDetected"* is set

## Description variant 2 of 2

\[Root.GetName\] security forces have uncovered proof that \[From.GetName\] was in fact a Changeling imposter. Unfortunately, \[From.GetName\]'s double was able to escape before being captured.

No clues to the location of the original \[From.GetName\] have been found, and \[From.GetSheHe\] is presumed dead.

Unlocked: Counter-Espionage Policy.

**Condition** (this text is used if):

- **Not:** Country flag *"espionageDetected"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recentChangelingInfiltration"* (5 years)
- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Options (1)

1. How many more are there?!

## Option 1 of 1: How many more are there?!

Button text key: `STH_dominion_flavour.1102.a`

### Effects

- Apply opinion modifier *"opinion_changeling_infiltration"* towards The source's source
- ***Behind the scenes:***
  - Sth Register Espionage Detection: **yes**

## Triggered By (1)

Events that fire this event:

- [Infiltrator Found](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1100.md) (`STH_dominion_flavour.1100`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Infiltrator Found](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1100.md) (`STH_dominion_flavour.1100`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Infiltrator Found](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1100.md) (`STH_dominion_flavour.1100`)
- depth 1: [Infiltrator Found](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1102.md) (`STH_dominion_flavour.1102`) <- **this event**

## Flags set by this event

`recentChangelingInfiltration`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
