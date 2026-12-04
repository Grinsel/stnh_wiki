# The Lost Colony

- **Type:** Event
- **ID:** `STH_terra_nova_event.10`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.10](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** The Lost Colony (text key `STH_terra_nova_event.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_terra_nova_1` ([image](https://www.stnewhorizons.org/pictures/terraNova1.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

\[From.GetName\] was the location of one of the United Earth's first extra-solar colonies. Having received no communications from the planet in years, every effort should be made to determine the fate of the expedition.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- **The source:**
  - Has Carrier Flag: STH Terra Flag
  - **Not:** Has Carrier Flag: STH Terra Flag Complete
- **The owner:**
  - Is an Earth story empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**
- **The source:**
  - Set Carrier Flag: STH Terra Flag Complete

## Options (1)

1. Investigate further.

## Option 1 of 1: Investigate further.

Button text key: `STH_terra_nova_event.10.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terra_nova_event.1](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) after 2 days

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_survey_planet`

## Triggers (1)

Events this event fires:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`) <- **this event**
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.2.md) (`STH_terra_nova_event.2`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.201.md) (`STH_terra_nova_event.201`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.202.md) (`STH_terra_nova_event.202`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) (`STH_terra_nova_event.4`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.6.md) (`STH_terra_nova_event.6`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) (`STH_terra_nova_event.401`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.501.md) (`STH_terra_nova_event.501`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.502.md) (`STH_terra_nova_event.502`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5031.md) (`STH_terra_nova_event.5031`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5032.md) (`STH_terra_nova_event.5032`)
- depth 5: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4001.md) (`STH_terra_nova_event.4001`)
- depth 5: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4002.md) (`STH_terra_nova_event.4002`)
- depth 5: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5021.md) (`STH_terra_nova_event.5021`)
- depth 5: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5022.md) (`STH_terra_nova_event.5022`)
- depth 5: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5023.md) (`STH_terra_nova_event.5023`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
