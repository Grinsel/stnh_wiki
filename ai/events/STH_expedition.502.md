# Three Year Mission 3: A derelict ship discovered

- **Type:** Event
- **ID:** `STH_expedition.502`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.502](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Three Year Mission 3: A derelict ship discovered (text key `STH_expedition.502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_f_alienship1` ([image](https://www.stnewhorizons.org/pictures/f_alien_ship1.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

We have detected what appears to be a derelict alien vessel floating in space that is not responding to our hails.

Moving closer to the ship a more detailed scan reveals that the ship has no working propulsion, communications or weapons. Further inspection also shows what appear to be marks of weapon damage on the ship's hull. Running a bio scan on the vessel shows weak readings of life forms aboard.

With all external scans now complete the question becomes should we board the vessel to continue finding out what happened to it or even offer possible assistance or should we just leave it be and not interfere with whatever is going on?

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fight_or_flight_event"*

## Options (2)

1. Send in a boarding party.
2. Not our business what they are up to. Leave.

## Option 1 of 2: Send in a boarding party.

Button text key: `STH_expedition.500.a`

### Effects

- Trigger event [STH_expedition.503](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) after 10 days

### Triggers events

- [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)

## Option 2 of 2: Not our business what they are up to. Leave.

Button text key: `STH_expedition.500.b`

### Effects

- **If the following is true:**
  - **The owner:**
    - Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic OR Is a Vulcan story empire
- **Then do:**
  - **The owner:**
    - Small Scaling Unity Reward: **yes**
- **Target "sth expedition leader 3":**
  - +50 Add Experience

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md) - via its own effects (not a specific option)
- [`STH_expedition_3.61`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.61.md) - via its own effects (not a specific option)
- [`STH_expedition_3.62`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.62.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`) <- **this event**

## Flags set by this event

`fight_or_flight_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
