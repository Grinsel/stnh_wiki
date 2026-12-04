# Dahj Asha Dies!

- **Type:** Event
- **ID:** `STH_synthetics.7`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.7](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Dahj Asha Dies! (text key `STH_synthetics.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_androidDead` ([image](https://www.stnewhorizons.org/pictures/androidDead.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The warning message arrived too late for \[romulan_nova_rescue_leader.GetName\] to leave the Starport and arrive to the Archives in time, they arrived only to see 10 heavily armed assailants attacking Asha. The young organic android fought bravely and with a speed and precision that even the most skilled commando could only dream of, however it was not to be and the overwhelming odds were too much and Asha was struck down by her attackers. Her final words a tantalising clue as to the whereabouts of the scientist the duo sought.

## Description variant 2 of 2

The attack was sudden and brutal seemingly coming from nowhere, the first attack disabled \[romulan_nova_rescue_leader.GetName\] and whilst Asha fought valiantly the overwhelming numbers were too much for even her superior reflexes and strength to handle. Their mission completed the attackers fled as suddenly as their appeared. The young 'woman' was only able to pass on a few details from the Archive before closing her eyes for the final time.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"la_sirena_crew_ashaDahj_dead"*

## Options (1)

1. The mission must continue.

## Option 1 of 1: The mission must continue.

Button text key: `STH_synthetics.7.a`

### Effects

- Small Fixed Influence Cost: **yes**
- Trigger event [STH_synthetics.8](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) after 2 days

### Triggers events

- [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`)

## Triggered By (1)

Events that fire this event:

- [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`) - via option 1 "Travel to the National Archives.", option 2 "Travel to the Starport."

## Triggers (1)

Events this event fires:

- [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`)
- depth 1: [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`)
- depth 1: [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`) <- **this event**
- depth 2: [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`)
- depth 3: [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) (`STH_synthetics.10`)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) (`STH_synthetics.11`)

## Flags set by this event

`la_sirena_crew_ashaDahj_dead`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
