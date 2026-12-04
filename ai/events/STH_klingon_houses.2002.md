# STH_klingon_houses.2002

- **Type:** Event
- **ID:** `STH_klingon_houses.2002`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.2002](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.2002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Is independent
- **None of the following:**
  - **For any country where:**
    - Country flag *"klingon_house_mrek"* is set
- **None of these:**
  - Country flag *"federation_integration_kdf_great_houses_integrate"* is set
  - Country flag *"federation_integration_kdf_great_houses_pirate"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Great House Mrek Effect: **yes**
- **The newly created country:**
  - Set country flag *"klingon_house_mrek"*
- **Add Intel Report:**
  - Category: Government
  - +3 Level
  - `days = 360`
  - Who: Event Target:Klingon House Mrek

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2001.md)
- depth 1: [`STH_klingon_houses.2002`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2002.md) <- **this event**

## Flags set by this event

`klingon_house_mrek`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
