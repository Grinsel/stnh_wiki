# Galactic Market: Established in \[market_founder_planet.GetStarName\]

- **Type:** Event
- **ID:** `action.104`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.104](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Galactic Market: Established in \[market_founder_planet.GetStarName\] (text key `action.99.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:galactic_market_station`
- **Picture:** `GFX_evt_financial_instruments` ([image](https://www.stnewhorizons.org/pictures/financial_instruments.webp))
- **Source file:** `on_action_events.txt`

## Description

Our marketing campaign on \[market_founder_planet.GetName\] has borne fruit, and the market-powers-that-be have seen fit to centralize much of their activity within the \[market_founder_planet.GetStarName\] system!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"has_market_access"*
- Enable Galactic Market: **yes**
- Establish Galactic Market STNH Effect: **yes**
- Apply modifier **"Market Nexus"** for -1 days
- Set Market Leader: **yes**
- Set global flag *"resolution_galactic_market_relocated_recently"* (18000 days)
- **Target "market founder planet.solar system.star":**
  - **Create Ambient Object:**
    - Type: Galactic Market Station
    - Location: This
  - **Last Created Ambient Object:**
    - Remember this globally as target *"galactic_market_station"*
    - Set Ambient Object Flag: Galactic Market Station Flag
    - **Set Location:**
      - **Target:** event_target:market_founder_planet.solar_system.star
      - Angle:
      - +40 Distance
- **Every Playable Country:**
  - **Where:**
    - Is a Galactic Community member
    - **Not:** Is the same as The root scope
  - Trigger event [action.101](https://www.stnewhorizons.org/ai/events/action.101.md)

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

**Tooltip:** *Galactic Market Station established in the \[galactic_market_station.solar_system.GetName\] system* (key `established_galactic_market_station`)

## Triggered By (1)

Events that fire this event:

- [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.99.md) (`action.99`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Galactic Market: Established](https://www.stnewhorizons.org/ai/events/action.101.md) (`action.101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`)
- depth 1: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.97.md) (`action.97`)
- depth 1: [`action.98`](https://www.stnewhorizons.org/ai/events/action.98.md)
- depth 2: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.99.md) (`action.99`)
- depth 3: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.104.md) (`action.104`) <- **this event**
- depth 4: [Galactic Market: Established](https://www.stnewhorizons.org/ai/events/action.101.md) (`action.101`)

## Flags set by this event

`galactic_market_station_flag`, `has_market_access`, `resolution_galactic_market_relocated_recently`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
