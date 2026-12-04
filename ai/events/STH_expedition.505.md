# An alien ship is hailing us

- **Type:** Event
- **ID:** `STH_expedition.505`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.505](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.505)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** An alien ship is hailing us (text key `STH_expedition.505.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_f_alienship1` ([image](https://www.stnewhorizons.org/pictures/f_alien_ship1.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

With hailing frequencies opened it is discovered that the crew of the ship haling us is infact of the same species as the ones discovered on the derelict ship. The aliens seem puzzled in finding our ship next to their damaged vessel that send a distress call back to their homeworld and seem to be powering weapons. This might take some explaining to do.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Explain the situation to them.

## Option 1 of 1: Explain the situation to them.

Button text key: `STH_expedition.505.a`

### Effects

- Trigger event [STH_expedition.506](https://www.stnewhorizons.org/ai/events/STH_expedition.506.md) after 10 days

### Triggers events

- [The aliens power down weapons](https://www.stnewhorizons.org/ai/events/STH_expedition.506.md) (`STH_expedition.506`)

## Triggered By (1)

Events that fire this event:

- [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The aliens power down weapons](https://www.stnewhorizons.org/ai/events/STH_expedition.506.md) (`STH_expedition.506`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)
- depth 4: [An alien ship is hailing us](https://www.stnewhorizons.org/ai/events/STH_expedition.505.md) (`STH_expedition.505`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
