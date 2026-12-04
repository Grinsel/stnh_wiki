# The Beacon of Kahless

- **Type:** Event
- **ID:** `STH_galactic_war.126`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.126](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.126)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** The Beacon of Kahless (text key `STH_galactic_war.126.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battle_binary_1` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

True to his word T'Kuvma has discovered the Beacon of Kahless within the space of the Federation, this fabled Beacon is said to unite the Houses in a common goal and against a common foe to bring the ultimate glory to the whole empire.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set
- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Light Of Kahless
  - Remember this globally as target *"light_of_kahless_destination"*

## Options (2)

1. For the glory of Kahless.
2. For the glory of Kahless.

## Option 1 of 2: For the glory of Kahless.

Button text key: `STH_galactic_war.126.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Trigger event [STH_galactic_war.127](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) after 25 days

### Triggers events

- [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`)

## Option 2 of 2: For the glory of Kahless.

Button text key: `STH_galactic_war.126.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Trigger event [STH_galactic_war.127](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) after 4 days

### Triggers events

- [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`)

## Triggered By (2)

Events that fire this event:

- [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md) - via its own effects (not a specific option)
- [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`) - from option 1, option 2

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) (`STH_galactic_war.126`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
