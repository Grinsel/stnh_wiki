# Devil in the Dark

- **Type:** Event
- **ID:** `STH_galactic_features.2021`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2021](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Devil in the Dark (text key `STH_galactic_features.2021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_janusVI` ([image](https://www.stnewhorizons.org/pictures/janusVI.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

A small number of the tactical teams assigned to hunt the so called 'devils in the dark' attacking the mining operations on \[From.GetName\] have been killed following several days of fighting. The creatures, heavily resistant to energy weapons, attacked ferociously.

The remaining miners on \[From.GetName\] are now safe, though the cost in lives has tempered the mood.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_galactic_features.2021.a`

### Effects

- Small Crew Cost: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Set Carrier Flag: Horta Discovered
    - Remove planet flag *"janus_mining_expansion"*

## Triggered By (2)

Events that fire this event:

- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`) - via option 2 "Send a tactical team to hunt the creatures."
- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) (`STH_galactic_features.2010`) - via option 2 "Send a tactical team to hunt the creatures."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) (`STH_galactic_features.2010`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2011.md) (`STH_galactic_features.2011`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2020.md) (`STH_galactic_features.2020`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2021.md) (`STH_galactic_features.2021`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
