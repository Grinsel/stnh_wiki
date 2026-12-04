# Galactic Market: Established in \[market_founder_planet.GetStarName\]

- **Type:** Event
- **ID:** `action.99`
- **Listed in:** [Events > action](groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.99](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.99)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `action.99.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"galactic_market_founded"*
- Trigger event [action.104](action.104.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [`action.98`](action.98.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Galactic Market: Established in \[market_founder_planet.GetStarName\]](action.104.md) (`action.104`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Birth of the Galactic Market](action.96.md) (`action.96`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Birth of the Galactic Market](action.96.md) (`action.96`)
- depth 1: [Birth of the Galactic Market](action.97.md) (`action.97`)
- depth 1: [`action.98`](action.98.md)
- depth 2: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](action.99.md) (`action.99`) <- **this event**
- depth 3: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](action.104.md) (`action.104`)
- depth 4: [Galactic Market: Established](action.101.md) (`action.101`)

## Flags set by this event

`galactic_market_founded`

---

[Events index](index.md) | [All areas](../index.md)
