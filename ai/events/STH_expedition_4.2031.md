# Flagship 3-Year Mission Year 2: Elementary

- **Type:** Event
- **ID:** `STH_expedition_4.2031`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2031](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2031)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Elementary (text key `STH_expedition.478.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

\[sth_expedition_Leader_flag.GetName\]! We need to make you aware that the Moriarty programme appears to have taken over the holodeck and is demanding his freedom and a shuttle. Failure to grant his demands would result in further attempts to take over the ship. Gathering the senior staff two options are presented, we could attempt to deceive the hologram and trap him in another program emulating his freedom or we could destroy the holodeck completely.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (2)

1. Attempt the deception.
2. Destroy the holodeck.

## Option 1 of 2: Attempt the deception.

Button text key: `STH_expedition.478.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_expedition_4.2032](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2032.md) after 5 days
    - **40:**
      - Trigger event [STH_expedition_4.2033](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2033.md) after 5 days

### Triggers events

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2032.md) (`STH_expedition_4.2032`)
- [World in a Bottle](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2033.md) (`STH_expedition_4.2033`)

## Option 2 of 2: Destroy the holodeck.

Button text key: `STH_expedition.478.b`

### Effects

- Gain Influence +100, Physics Research -150

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2030.md) (`STH_expedition_4.2030`) - via option 1 "Let the crew enjoy themselves."

## Triggers (2)

Events this event fires:

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2032.md) (`STH_expedition_4.2032`) - from option 1
- [World in a Bottle](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2033.md) (`STH_expedition_4.2033`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2030.md) (`STH_expedition_4.2030`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2030.md) (`STH_expedition_4.2030`)
- depth 1: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2031.md) (`STH_expedition_4.2031`) <- **this event**
- depth 2: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2032.md) (`STH_expedition_4.2032`)
- depth 2: [World in a Bottle](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2033.md) (`STH_expedition_4.2033`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
