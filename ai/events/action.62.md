# End of the \[LastKilledCountryName\]

- **Type:** Event
- **ID:** `action.62`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.62](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** End of the \[LastKilledCountryName\] (text key `action.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_city_ruins` ([image](https://www.stnewhorizons.org/pictures/city_ruins.webp))
- **Source file:** `on_action_events.txt`

## Description

The empire formerly known as the \[LastKilledCountryName\] has been destroyed by its enemies. How this will affect the political climate of the galaxy remains to be seen.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - Sth Mirror Maps: **no**
  - Is a Vulcan story empire OR Country flag *"andorian_empire"* is set OR Country flag *"tellarian_technocracy"* is set OR Country flag *"denobulan_unity"* is set
  - Years passed: 0

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

## Triggered By (1)

Events that fire this event:

- [`action.61`](https://www.stnewhorizons.org/ai/events/action.61.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`action.61`](https://www.stnewhorizons.org/ai/events/action.61.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.61`](https://www.stnewhorizons.org/ai/events/action.61.md)
- depth 1: [End of the \[LastKilledCountryName\]](https://www.stnewhorizons.org/ai/events/action.62.md) (`action.62`) <- **this event**
- depth 1: [End of the \[LastKilledCountryName\]](https://www.stnewhorizons.org/ai/events/action.63.md) (`action.63`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
