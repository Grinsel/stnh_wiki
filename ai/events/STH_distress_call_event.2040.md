# Eye of the Needle

- **Type:** Event
- **ID:** `STH_distress_call_event.2040`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2040](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Eye of the Needle (text key `STH_distress_call_event.2040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanScoutShip` ([image](https://www.stnewhorizons.org/pictures/romulanScoutShip.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A \[From.GetName\] vessel has appeared around \[Root.Capital.GetName\], crewed by \[Root.GetName\] citizens claiming to be from several decades in the future.

Telling a story of being stranded in the Delta Quadrant against their will, encountering a micro wormhole and repelling a boarding party from and seizing control of a \[From.GetName\] ship, many are sceptical of the claim.

Quantum dating and genetic testing seems to confirm matters, while an analysis of the changes made to the \[From.GetName\] vessel following its capture suggest technical knowledge decades ahead of the \[Root.GetName\] today.

## Description variant 2 of 2

An unknown alien vessel has appeared around \[Root.Capital.GetName\], crewed by \[Root.GetName\] citizens claiming to be from several decades in the future.

Telling a story of being stranded in the Delta Quadrant against their will, encountering a micro wormhole and repelling a boarding party from and seizing control of an alien ship, many are sceptical of the claim.

Quantum dating and genetic testing seems to confirm matters, while an analysis of the changes made to the alien vessel following its capture suggest technical knowledge decades ahead of the \[Root.GetName\] today.

## Options (1)

1. Intriguing.

## Option 1 of 1: Intriguing.

Button text key: `STH_distress_call_event.2040.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Physics Research
- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Engineering Research

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2020.md) (`STH_distress_call_event.2020`) - via option 1 "Disastrous."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) (`STH_distress_call_event.2011`)
- depth 3: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2020.md) (`STH_distress_call_event.2020`)
- depth 4: [Eye of the Needle](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2040.md) (`STH_distress_call_event.2040`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
