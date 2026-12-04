# Minimal damage done to the alien ship

- **Type:** Event
- **ID:** `STH_expedition.512`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.512](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.512)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Minimal damage done to the alien ship (text key `STH_expedition.512.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_f_alien_ship2` ([image](https://www.stnewhorizons.org/pictures/f_alien_ship2.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

After a couple of shots with minimal damage done to the alien attackers the captain of our ship orders power to be transferred from weapons to scanners and to do a detailed scan of the enemy ship's power usage when it fires it weapons the next time.

While a fresh wave of enemy weapon fire rocks the ship and knocks even more systems off-line the scan reveals a potential weakness on the enemy ship. A faint reading of an energy conduct junction where energy is channelled from the ship's powercore to various weapon systems is detected on the ship's hull.

However with our ship already in such a weak condition it is likely we will only get one shot at this. The captain orders the ship to move to an ideal firing angle.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. This is it. All available power to weapons!

## Option 1 of 1: This is it. All available power to weapons!

Button text key: `STH_expedition.512.o`

### Effects

- Trigger event [STH_expedition.513](https://www.stnewhorizons.org/ai/events/STH_expedition.513.md) after 10 days

### Triggers events

- [Big explosion on the hostile alien vessel](https://www.stnewhorizons.org/ai/events/STH_expedition.513.md) (`STH_expedition.513`)

## Triggered By (2)

Events that fire this event:

- [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`) - via option 2 "Ignore the ship. Focus on the battle."
- [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.510.md) (`STH_expedition.510`) - via option 1 "Battle stations!"

## Triggers (1)

Events this event fires:

- [Big explosion on the hostile alien vessel](https://www.stnewhorizons.org/ai/events/STH_expedition.513.md) (`STH_expedition.513`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)
- depth 4: [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`)
- depth 5: [Minimal damage done to the alien ship](https://www.stnewhorizons.org/ai/events/STH_expedition.512.md) (`STH_expedition.512`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
