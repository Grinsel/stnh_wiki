# The Ocampan Renaissance

- **Type:** Event
- **ID:** `STH_caretaker.115`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.115](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The Ocampan Renaissance (text key `STH_caretaker.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genetics` ([image](https://www.stnewhorizons.org/pictures/genetics.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

On the distant planet of Ocampa V orbiting a star 70,000 light years from the Alpha Quadrant a small band of Ocampa head towards the settlement of their ancestors. Who knows what the future has in store?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ocampan_commonwealth"* is set
  - Remember this as target *"ocampa_target"*
- **Target "ocampan target":**
  - Set Country Type: Fail text
  - Set country flag *"warpcapable_age"*
  - Set Pre Ftl Age: Warp-capable Age

## Options (1)

1. OK.

## Option 1 of 1: OK.

Button text key: `STH_caretaker.115.a`

### Effects

- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set OR Country flag *"cardassian_union"* is set
- **Then do:**
  - Trigger event [STH_caretaker.150](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) after 200 days

### Triggers events

- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`)

## Triggered By (1)

Events that fire this event:

- [`STH_caretaker.114`](https://www.stnewhorizons.org/ai/events/STH_caretaker.114.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 13.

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
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`)
- depth 13: [The Ocampan Renaissance](https://www.stnewhorizons.org/ai/events/STH_caretaker.115.md) (`STH_caretaker.115`) <- **this event**

## Flags set by this event

`warpcapable_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
