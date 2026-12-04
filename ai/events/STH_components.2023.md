# Attempt Failed

- **Type:** Event
- **ID:** `STH_components.2023`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2023](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Attempt Failed (text key `STH_components.2023.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgAssimilation1` ([image](https://www.stnewhorizons.org/pictures/borgAssimilation1.webp))
- **Source file:** `STH_component_events.txt`

## Description

Our attempt to liberate our lost leader from the cluches of the Borg has failed, they are now part of the Collective along with many of our tactical secrets.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Gain Unity -100, Trained Officers -250, Energy Credits -100

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2021.md) (`STH_components.2021`) - via option 1 "Attempt to rescue \[fromfrom.GetName\]."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2021.md) (`STH_components.2021`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2021.md) (`STH_components.2021`)
- depth 1: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2022.md) (`STH_components.2022`)
- depth 1: [Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_components.2023.md) (`STH_components.2023`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
