# Cold Fires - Suspiria's Offer

- **Type:** Event
- **ID:** `STH_caretaker.999`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.999](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Cold Fires - Suspiria's Offer (text key `STH_caretaker.999.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The toxin has the desired impact and the pain stops, the small child takes a step back, clearly gathering herself to make the next move. The opportunity is there to speak and explain all that occurred during those first days in the Delta Quadrant. Unable to act Suspira can only listen to the story, which appears to break through the anger.

Suspiria explains that her species, the Nacene, who were explorers, did a great wrong to the population of Ocampa V, the Caretaker and her were chosen to stay behind to undoing this great wrong, but Suspira saw that by protecting the Ocampa they were also entrapping them and so with great sorrow she left with a handful of Ocampans.

However it is now her time to leave as well, but she would sacrifice her last energy to grant us one final request. Return home, but in turn destroy the Array and the Ocampa who refuse to leave or send the Ocampa back to their homeworld to be with their own kind.

## Description variant 2 of 2

Suspiria explains that her species, the Nacene, who were explorers, did a great wrong to the population of Ocampa V, the Caretaker and her were chosen to stay behind to undoing this great wrong, but Suspira saw that by protecting the Ocampa they were also entrapping them and so with great sorrow she left with a handful of Ocampans.

However it is now her time to leave as well, but she would sacrifice her last energy to grant us one final request. Return home, but in turn destroy the Array and the Ocampa who refuse to leave or send the Ocampa back to their homeworld to be with their own kind.

## Options (3)

1. Damn the Ocampa, send us home.
2. Return the Ocampa home.
3. We ask nothing, go in peace Suspiria.

## Option 1 of 3: Damn the Ocampa, send us home.

Button text key: `STH_caretaker.999.a`

### Effects

- Trigger event [STH_caretaker.111](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md) after 2 days
- Set country flag *"VOY_ColdFire_askHome"*

### Triggers events

- [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)

### Flags set

`VOY_ColdFire_askHome`

## Option 2 of 3: Return the Ocampa home.

Button text key: `STH_caretaker.999.b`

### Effects

- Trigger event [STH_caretaker.114](https://www.stnewhorizons.org/ai/events/STH_caretaker.114.md) after 2 days

### Triggers events

- [`STH_caretaker.114`](https://www.stnewhorizons.org/ai/events/STH_caretaker.114.md)

## Option 3 of 3: We ask nothing, go in peace Suspiria.

Button text key: `STH_caretaker.999.c`

### Effects

- Trigger event [STH_caretaker.113](https://www.stnewhorizons.org/ai/events/STH_caretaker.113.md) after 2 days
- Set country flag *"VOY_ColdFire_askNothing"*

### Triggers events

- [Cold Fires - The Next Chapter](https://www.stnewhorizons.org/ai/events/STH_caretaker.113.md) (`STH_caretaker.113`)

### Flags set

`VOY_ColdFire_askNothing`

## Triggered By (1)

Events that fire this event:

- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`) - via option 1 "OK."

## Triggers (3)

Events this event fires:

- [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md) - from option 1
- [Cold Fires - The Next Chapter](https://www.stnewhorizons.org/ai/events/STH_caretaker.113.md) (`STH_caretaker.113`) - from option 3
- [`STH_caretaker.114`](https://www.stnewhorizons.org/ai/events/STH_caretaker.114.md) - from option 2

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
- depth 9: [Cold Fires - The End](https://www.stnewhorizons.org/ai/events/STH_caretaker.110.md) (`STH_caretaker.110`)
- depth 10: [...Almost Too Much to Handle](https://www.stnewhorizons.org/ai/events/STH_caretaker.108.md) (`STH_caretaker.108`)
- depth 11: [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`)
- depth 12: [Cold Fires - Suspiria's Offer](https://www.stnewhorizons.org/ai/events/STH_caretaker.999.md) (`STH_caretaker.999`) <- **this event**

## Flags set by this event

`VOY_ColdFire_askHome`, `VOY_ColdFire_askNothing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
