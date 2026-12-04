# Undine Agent Found

- **Type:** Event
- **ID:** `STH_espionage_mechanic.193`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.193](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.193)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Undine Agent Found (text key `STH_espionage_mechanic.193.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetName\] security forces have uncovered proof that \[From.GetName\] was in fact an Undine imposter. Unfortunately, \[From.GetName\]'s double was killed trying to escape capture.

No clues to the location of the original \[From.GetName\] have been found, and \[From.GetSheHe\] is presumed dead.

**Condition** (this text is used if):

- Country flag *"espionageDetected"* is set

## Description variant 2 of 2

\[Root.GetName\] security forces have uncovered proof that \[From.GetName\] was in fact an Undine imposter. Unfortunately, \[From.GetName\]'s double was killed trying to escape capture.

No clues to the location of the original \[From.GetName\] have been found, and \[From.GetSheHe\] is presumed dead.

Unlocked: Counter-Espionage Policy.

**Condition** (this text is used if):

- **Not:** Country flag *"espionageDetected"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recentUndineInfiltration"* (5 years)
- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Options (1)

1. How do they breach our security?

## Option 1 of 1: How do they breach our security?

Button text key: `STH_espionage_mechanic.193.a`

### Effects

- Apply opinion modifier *"opinion_undine_infiltration"* towards The source's source
- ***Behind the scenes:***
  - Sth Register Espionage Detection: **yes**

## Triggered By (1)

Events that fire this event:

- [Undine Agent Found](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.191.md) (`STH_espionage_mechanic.191`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Undine Agent Found](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.191.md) (`STH_espionage_mechanic.191`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Undine Agent Found](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.191.md) (`STH_espionage_mechanic.191`)
- depth 1: [Undine Agent Found](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.193.md) (`STH_espionage_mechanic.193`) <- **this event**

## Flags set by this event

`recentUndineInfiltration`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
