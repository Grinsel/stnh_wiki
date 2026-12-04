# The Last Battlefield

- **Type:** Event
- **ID:** `STH_cheronite.3`
- **Listed in:** [Events > STH_cheronite](https://www.stnewhorizons.org/ai/events/groups/sth-cheronite.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.3](https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cheronite` (faction: generic, category: story, 10 events)
- **Title:** The Last Battlefield (text key `STH_cheronite.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:cheronite_capital_world`
- **Picture:** `GFX_evt_nuclear_explosion` ([image](https://www.stnewhorizons.org/pictures/nuclear_explosion.webp))
- **Source file:** `STH_cheronite_story_events.txt`

## Description

We have received some rather baffling reports from one of our deep space stations in the Beta Quadrant. Reportedly, a planetary crisis of some kind has recently devastated Cheron Prime. We are yet unable to determine the nature of this event, so perhaps it is wise to send a ship to investigate and look for survivors.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - **Any Agreement:**
    - **Any one of:**
      - Agreement Preset: Dominion Member World
      - Agreement Preset: Preset Dominion Member Human
      - Agreement Preset: United Federation of Planets Member World
      - Agreement Preset: Member World
      - Agreement Preset: Preset Agency
      - Agreement Preset: Great House
      - Agreement Preset: Great House Disloyal

## Options (2)

1. Dispatch an expedition.
2. We are not interested.

## Option 1 of 2: Dispatch an expedition.

Button text key: `STH_cheronite.3.a`

### Effects

- **Begin event chain:**
  - Event Chain: Last Battlefield Chain
  - **Target:** ROOT.OWNER
- ***Behind the scenes:***
  - Trigger event [STH_cheronite.4](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [`STH_cheronite.4`](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md)

## Option 2 of 2: We are not interested.

Button text key: `STH_cheronite.3.b`

### Effects

- **The owner:**
  - Small Fixed Influence Reward: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (1)

Events that fire this event:

- [`STH_cheronite.2`](https://www.stnewhorizons.org/ai/events/STH_cheronite.2.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_cheronite.4`](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_cheronite.2`](https://www.stnewhorizons.org/ai/events/STH_cheronite.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cheronite.2`](https://www.stnewhorizons.org/ai/events/STH_cheronite.2.md)
- depth 1: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md) (`STH_cheronite.3`) <- **this event**
- depth 2: [`STH_cheronite.4`](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `last_battlefield_chain`

- **Title:** none in the data
- **Picture:** `GFX_evt_nuclear_explosion`
- **Source file:** `STH_cheronite_event_chains.txt`
- **Other events referring to it (7):** [`STH_cheronite.4`](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.5.md) (`STH_cheronite.5`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.6.md) (`STH_cheronite.6`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.8.md) (`STH_cheronite.8`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.9.md) (`STH_cheronite.9`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.10.md) (`STH_cheronite.10`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
