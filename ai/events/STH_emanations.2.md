# Unusual readings from an asteroid field

- **Type:** Event
- **ID:** `STH_emanations.2`
- **Listed in:** [Events > STH_emanations](https://www.stnewhorizons.org/ai/events/groups/sth-emanations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_emanations&selectedEvent=STH_emanations.2](https://www.stnewhorizons.org/events.html?namespace=STH_emanations&selectedEvent=STH_emanations.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_emanations` (faction: generic, category: anomaly, 4 events)
- **Title:** Unusual readings from an asteroid field (text key `STH_emanations.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindusRemains` ([image](https://www.stnewhorizons.org/pictures/xindusRemains.webp))
- **Source file:** `STH_anomaly_emanations.txt`

## Description

For sometime now we have detected ever increasing signs of some previously unknown element being present in one of the asteroid fields belonging to our empire. While at first these readings were believed to be nothing more than just some sensor cliches no malfunctions have been found from our sensors and at the same time the odd readings have kept steadily increasing. So it is believed now that the readings do merit further scientific study.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"emanations_lanched"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Emanations
  - Remember this as target *"emanations"*

## Options (1)

1. A science ship is required to explore the issue.

## Option 1 of 1: A science ship is required to explore the issue.

Button text key: `STH_emanations.2.a`

### Effects

- **Enable special project:**
  - Name: Unusual readings coming from an asteroid field
  - Owner: Root
  - Location: Event Target:Emanations
- Set global flag *"emanations_lanched"*

### Flags set

`emanations_lanched`

## Triggered By (1)

Events that fire this event:

- [`STH_emanations.1`](https://www.stnewhorizons.org/ai/events/STH_emanations.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_emanations.1`](https://www.stnewhorizons.org/ai/events/STH_emanations.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_emanations.1`](https://www.stnewhorizons.org/ai/events/STH_emanations.1.md)
- depth 1: [Unusual readings from an asteroid field](https://www.stnewhorizons.org/ai/events/STH_emanations.2.md) (`STH_emanations.2`) <- **this event**

## Flags set by this event

`emanations_lanched`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
