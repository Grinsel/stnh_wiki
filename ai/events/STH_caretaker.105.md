# The Second Caretaker

- **Type:** Event
- **ID:** `STH_caretaker.105`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.105](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The Second Caretaker (text key `STH_caretaker.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerArray` ([image](https://www.stnewhorizons.org/pictures/caretakerArray.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Without warning a small child, no older than ten, appears in the centre of the room. On first glance she appears innocent, almost angelic, but on deeper inspection there is a pain, worse an anger behind those still eyes that betrayed the inescapable fact that this is no child. A voice fills the mind of all onboard and in an piercing voice states, you killed my love, you are the ones that destroyed my companion and now you will suffer... Then all that the crew could feel was pain, as if the very fabric of space was tearing them apart and not just the crew, the very ship itself screamed with the raw emotion that emanated from the child. A pain and power that could destroy them all.

## Options (4)

1. We did not kill him.
2. Stop!
3. You are killing us!
4. Use the toxin now.

## Option 1 of 4: We did not kill him.

Button text key: `STH_caretaker.105.a`

### Shows if

The option is only shown if:

- Country flag *"VOY_ColdFire_accept"* is set

### Effects

- **Randomly choose one of:**
  - **70:**
    - Trigger event [STH_caretaker.109](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) after 1 days
  - **30:**
    - Trigger event [STH_caretaker.106](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) after 1 days

### Triggers events

- [The Pain Continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) (`STH_caretaker.106`)
- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`)

## Option 2 of 4: Stop!

Button text key: `STH_caretaker.105.b`

### Shows if

The option is only shown if:

- Country flag *"VOY_ColdFire_demand"* is set

### Effects

- **Randomly choose one of:**
  - **10:**
    - Trigger event [STH_caretaker.109](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) after 1 days
  - **90:**
    - Trigger event [STH_caretaker.106](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) after 1 days

### Triggers events

- [The Pain Continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) (`STH_caretaker.106`)
- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`)

## Option 3 of 4: You are killing us!

Button text key: `STH_caretaker.105.c`

### Shows if

The option is only shown if:

- Country flag *"VOY_ColdFire_reluctant"* is set

### Effects

- **Randomly choose one of:**
  - **40:**
    - Trigger event [STH_caretaker.109](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) after 1 days
  - **60:**
    - Trigger event [STH_caretaker.106](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) after 1 days

### Triggers events

- [The Pain Continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) (`STH_caretaker.106`)
- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`)

## Option 4 of 4: Use the toxin now.

Button text key: `STH_caretaker.105.d`

### Shows if

The option is only shown if:

- Country flag *"VOY_ColdFire_toxin"* is set

### Effects

- Trigger event [STH_caretaker.111](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)

### Triggers events

- [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)

## Triggered By (1)

Events that fire this event:

- [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`) - via option 1 "Suspiria..."

## Triggers (3)

Events this event fires:

- [The Pain Continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) (`STH_caretaker.106`) - from option 1, option 2, option 3
- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`) - from option 1, option 2, option 3
- [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md) - from option 4

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
