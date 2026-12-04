# Equinox - Under Attack

- **Type:** Event
- **ID:** `STH_caretaker.151`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.151](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.151)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Equinox - Under Attack (text key `STH_caretaker.151.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_equinoxAttack` ([image](https://www.stnewhorizons.org/pictures/EquinoxAttack.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Voyager arrives on the scene, the Equinox is heavily damaged and being swarmed by assailants, its shields failing and fires are clearly visible beneath the exposed hull. The science ship was only meant for localised missions and is obviously no match for whoever the attackers are. Going to red alert Voyager flew in weapons hot, the superior firepower of the Intrepid Class ship made short work of the unknown aliens. The Equinox is safe for now.

## Description variant 2 of 3

The Havra arrives into the battle weapons firing, the Eisn is heavily damaged and being swarmed by assailants, its shields failing and fires are clearly visible beneath the exposed hull. The state of the art weapons on the Havra are enough to cause the attackers to withdraw. The Eisn is safe for now.

## Description variant 3 of 3

Adopting a fire first approach the Vetar unleashes a barrage of torpedoes at the vessels swarming the Bestenes, which was rapidly losing shields and life support. The smaller ship appears to be in much worse shape than previously thought, multiple scorch makes adorn the hull and it looks like rescue could not have come soon enough.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_ColdFire_complete"*

## Options (1)

1. The ship is safe.

## Option 1 of 1: The ship is safe.

Button text key: `STH_caretaker.151.a`

### Effects

- **Randomly choose one of:**
  - **50:**
    - Set variable *"voyaging_leader_health"* = 20
  - **50:**
    - Set variable *"voyaging_leader_health"* = -20
- Trigger event [STH_caretaker.152](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) after 10 days

### Triggers events

- [Equinox - A Moral Decision](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) (`STH_caretaker.152`)

## Triggered By (1)

Events that fire this event:

- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`) - via option 1 "Set course, maximum warp!"

## Triggers (1)

Events this event fires:

- [Equinox - A Moral Decision](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) (`STH_caretaker.152`) - from option 1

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
- depth 13: [Equinox - Under Attack](https://www.stnewhorizons.org/ai/events/STH_caretaker.151.md) (`STH_caretaker.151`) <- **this event**

## Flags set by this event

`VOY_ColdFire_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
