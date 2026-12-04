# Flagship 3-Year Mission Year 2: Elementary

- **Type:** Event
- **ID:** `STH_expedition_4.2030`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2030](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Elementary (text key `STH_expedition.477.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Recent shipboard activity has included the increasing use of a new holodeck program based on one of the 18th/19th centuries greatest fictional detectives, Sherlock Holmes. The programme has been designed to adapt and provide a villian worthy of the player. The crew are thoroughly enjoying the increasingly difficult stories and the devious arch villain Moriarty.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (2)

1. Let the crew enjoy themselves.
2. The crew should have more important things to do.

## Option 1 of 2: Let the crew enjoy themselves.

Button text key: `STH_expedition.477.a`

### Effects

- Trigger event [STH_expedition_4.2031](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2031.md) after 5 days (random delay up to 2 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - +10 Add Experience

### Triggers events

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2031.md) (`STH_expedition_4.2031`)

## Option 2 of 2: The crew should have more important things to do.

Button text key: `STH_expedition.477.b`

## Triggers (1)

Events this event fires:

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2031.md) (`STH_expedition_4.2031`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2030.md) (`STH_expedition_4.2030`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2030.md) (`STH_expedition_4.2030`) <- **this event**
- depth 1: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2031.md) (`STH_expedition_4.2031`)
- depth 2: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2032.md) (`STH_expedition_4.2032`)
- depth 2: [World in a Bottle](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2033.md) (`STH_expedition_4.2033`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
