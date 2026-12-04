# A good day to die

- **Type:** Event
- **ID:** `STH_confederacy_flavour.3`
- **Listed in:** [Events > STH_confederacy_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-confederacy-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_confederacy_flavour&selectedEvent=STH_confederacy_flavour.3](https://www.stnewhorizons.org/events.html?namespace=STH_confederacy_flavour&selectedEvent=STH_confederacy_flavour.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_confederacy_flavour` (faction: generic, category: misc, 7 events)
- **Title:** A good day to die (text key `STH_confederacy_flavour.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_confederacy_victory` ([image](https://www.stnewhorizons.org/pictures/confederation_victory.webp))
- **Source file:** `STH_confederation_flavour_events.txt`

## Description

The Klingon's thought they could stand against the might of the Confederation Corps, but our forces demonstrated that their notions of honour and glory pale into insignificance against the phasers and torpedoes of our mighty warships.

Our soldiers have brought back a trophy taken from one foolish old warrior who dared challenge one of our generals, we never promised a fair fight.

## Trigger Conditions

The event can only fire if:

- Country flag *"confederacy_of_earth"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_confederacy_flavour.3 - Fired"*

## Options (1)

1. Perhaps it was a good day to die.

## Option 1 of 1: Perhaps it was a good day to die.

Button text key: `STH_confederacy_flavour.3.a`

### Effects

- Add Relic: A trophy from defeating the Klingons

## Triggered By (1)

Events that fire this event:

- [`STH_confederacy_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_confederacy_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.1.md)
- depth 5: [A good day to die](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.3.md) (`STH_confederacy_flavour.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
