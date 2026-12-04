# The adventure continues

- **Type:** Event
- **ID:** `STH_caretaker.18`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.18](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The adventure continues (text key `STH_caretaker.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starfleetVoyager` ([image](https://www.stnewhorizons.org/pictures/starfleetVoyager.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The Caretaker sends one final message 'thank you' and a burst of energy towards the small planet before lowering its shields. Voyager raises its shields and fires two high yield torpedoes which causes a chain reaction within the ancient station. The shockwave encompasses the hostile ships who beat a hasty retreat.

Once the dust settles Captain Janeway knows that in securing the future of the innocent beings unaware of the action above them, she has trapped her crew and ship so many miles from home. But isn't this the duty of every Starfleet Captain and a mission to explore strange new worlds and go where no man has gone before...

## Description variant 2 of 3

The Caretaker sends one final message acknowledgement and a burst of energy towards the small planet before lowering its shields. The Havra raises its shields and fires two high yield torpedoes which causes a chain reaction within the ancient station. The shockwave encompasses the hostile ships who beat a hasty retreat. Once the dust settles Commander Rekar knows that with knowledge comes power but at the cost of a chance to return home. However the Commander knows that Havra means 'voyager' in his native tongue and this new domain could bring untold advantages for the empire.

## Description variant 3 of 3

The Caretaker acknowledges the sacrifice of the Vetar and sends a burst of energy towards the small planet before lowering its shields. Vetar raises its shields and fires two high yield torpedoes which causes a chain reaction within the ancient station. The shockwave encompasses the hostile ships who beat a hasty retreat. Once the calm is restored Gul Evek knows that the sacrifices made today could lead to benefits for all Cardassians and ultimately it is the duty of all loyal Cardassians to serve the Union.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_delta_quadrant_adventure"*
- Set country flag *"caretaker_array_destroyed"*
- Set country flag *"VOY_bonus_crew_caretaker"*

## Options (3)

1. We will do our duty.
2. We will do our duty.
3. We will do our duty.

## Option 1 of 3: We will do our duty.

Button text key: `STH_caretaker.18.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- **The owner:**
  - Gain Unity +100, Energy Credits +500, Engineering Research +100
- **Target "voyaging ship leader":**
  - +500 Add Experience

## Option 2 of 3: We will do our duty.

Button text key: `STH_caretaker.18.b`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set

### Effects

- **The owner:**
  - Gain Unity +50, Minerals +550, Physics Research +100
- ***Behind the scenes:***
  - Trigger event [STH_caretaker.40](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) after 100 days (random delay up to 10 days)
- **Target "voyaging ship leader":**
  - +500 Add Experience

### Triggers events

- [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)

## Option 3 of 3: We will do our duty.

Button text key: `STH_caretaker.18.c`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set

### Effects

- **The owner:**
  - Gain Unity +50, Energy Credits +550, Society Research +100
- ***Behind the scenes:***
  - Trigger event [STH_caretaker.40](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) after 100 days (random delay up to 10 days)
- **Target "voyaging ship leader":**
  - +500 Add Experience

### Triggers events

- [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)

## Triggered By (4)

Events that fire this event:

- [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md) - via its own effects (not a specific option)
- [`STH_caretaker.20`](https://www.stnewhorizons.org/ai/events/STH_caretaker.20.md) - via its own effects (not a specific option)
- [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md) - via its own effects (not a specific option)
- [`STH_caretaker.22`](https://www.stnewhorizons.org/ai/events/STH_caretaker.22.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`) - from option 2, option 3

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`) <- **this event**

## Flags set by this event

`caretaker_array_destroyed`, `VOY_bonus_crew_caretaker`, `VOY_delta_quadrant_adventure`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
