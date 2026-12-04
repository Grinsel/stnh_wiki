# Galactic Market: Established

- **Type:** Event
- **ID:** `action.101`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.101](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Galactic Market: Established (text key `action.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_financial_instruments` ([image](https://www.stnewhorizons.org/pictures/financial_instruments.webp))
- **Source file:** `on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The center of galactic commerce has manifested in the \[galactic_market_station.solar_system.GetName\] system, within the borders of the \[From.GetName\]. The \[From.GetAdj\] administration has officially legitimized this marketplace, where resources can be bought and sold through unaffiliated third parties.

**Condition** (this text is used if):

- **Not:** Is Xenophobe

## Description variant 2 of 2

The dubious xenos of the \[From.GetName\] have established a marketplace for the trade of alien goods. While we are naturally loath to take part in this exchange, the option is available to us.

**Condition** (this text is used if):

- Is Xenophobe

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"has_market_access"*
- Enable Galactic Market: **yes**

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

## Triggered By (1)

Events that fire this event:

- [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.104.md) (`action.104`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`)
- depth 1: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.97.md) (`action.97`)
- depth 1: [`action.98`](https://www.stnewhorizons.org/ai/events/action.98.md)
- depth 2: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.99.md) (`action.99`)
- depth 3: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.104.md) (`action.104`)
- depth 4: [Galactic Market: Established](https://www.stnewhorizons.org/ai/events/action.101.md) (`action.101`) <- **this event**

## Flags set by this event

`has_market_access`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
