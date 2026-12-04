# The faith of the crew

- **Type:** Event
- **ID:** `STH_expedition.503`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.503](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** The faith of the crew (text key `STH_expedition.503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_f_aliens_hanging` ([image](https://www.stnewhorizons.org/pictures/f_aliens_hanging.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

Upon entering the alien ship our away team discovers the ship to have a nitrogen-methane atmosphere and temperatures below zero. However there is no sign of the crew anywhere.

The away team enters into a large hall where their work lights catch a glimpse of something hanging from the sealing. This turns up to be members of the alien crew hanging upside down hooked to a pumping device that is flushing their bodies with some sort of fluid. It now becomes obvious that someone is harvesting something from the alien bodies and thus will most likely be coming back at some point to collect it. Also judging from the probable battle damage on the alien ship and the condition of the crew it seems very likely that who ever these collectors are they probably aren't too friendly.

Taking this into account should we continue our voyage and not risk a confrontation or should we stay and try to find away to contact the homeworld of the derelict ship?

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (2)

1. Try to contact the alien homeworld.
2. Continue our voyage.

## Option 1 of 2: Try to contact the alien homeworld.

Button text key: `STH_expedition.503.a`

### Effects

- Trigger event [STH_expedition.504](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md) after 10 days

### Triggers events

- [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)

## Option 2 of 2: Continue our voyage.

Button text key: `STH_expedition.503.b`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Engineering Research
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set OR Leader flag *"sth_expedition_leader_2"* is set OR Leader flag *"sth_expedition_leader_3"* is set
  - +150 Add Experience

## Triggered By (3)

Events that fire this event:

- [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`) - via option 1 "Send in a boarding party."
- [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`) - via option 1 "Send in a boarding party."
- [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`) - via option 1 "Send in a boarding party."

## Triggers (1)

Events this event fires:

- [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
