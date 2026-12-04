# Big explosion on the hostile alien vessel

- **Type:** Event
- **ID:** `STH_expedition.513`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.513](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.513)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Big explosion on the hostile alien vessel (text key `STH_expedition.513.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_f_alien_ship_2_damage` ([image](https://www.stnewhorizons.org/pictures/f_alien_ship_2_damage.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

When the ship has achieved optimal firing angle the captain gives the order to concentrate the fire of all available weapons on the detected energy conduit junction and to give it everything the ship has got, knowing that this will most likely be the last chance they have left.

With multiple weapons hitting the junction at once a violent explosion strikes the alien ship with power levels seemingly fluctuating on board of it. The alien vessel turns slowly around, with seemingly it's weapons disabled, and engages its warp drive leaving the system.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. That was a close call.

## Option 1 of 1: That was a close call.

Button text key: `STH_expedition.513.o`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set OR Leader flag *"sth_expedition_leader_2"* is set OR Leader flag *"sth_expedition_leader_3"* is set
  - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Minimal damage done to the alien ship](https://www.stnewhorizons.org/ai/events/STH_expedition.512.md) (`STH_expedition.512`) - via option 1 "This is it. All available power to weapons!"

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)
- depth 4: [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`)
- depth 5: [Minimal damage done to the alien ship](https://www.stnewhorizons.org/ai/events/STH_expedition.512.md) (`STH_expedition.512`)
- depth 6: [Big explosion on the hostile alien vessel](https://www.stnewhorizons.org/ai/events/STH_expedition.513.md) (`STH_expedition.513`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
