# The Wait

- **Type:** Event
- **ID:** `STH_romulan_flavour.100`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.100](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** The Wait (text key `STH_romulan_flavour.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

'How long?' he asks, the storm beating at his coat like a flurry of drunken fists.

'As long as is needed, and not an hour less,' I reply.

'You said that last year you old veruul!'

'And the year before and the year before and the year before. Which of us is the veruul for asking questions we know the answer to?'

Revalus, an author famed for popularising the brutal inflection of the Rateg working class in prose, has released his final novel. 'The Wait' tells the story of a Centurion honouring the orders of his commander to guard a passage in the Chula Valley for thirty years.

The narrative reveals the value of obedience, discipline and professional honour, traditional Romulan patriotic values that have earned Revalus the favour of \[Root.GetRulerTitle\] \[Root.GetRulerName\].

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_romulan_flavour.100.a`

### Effects

- Medium Fixed Unity Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- Apply modifier **"The Wait"** for 10 years

## Triggered By (1)

Events that fire this event:

- [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md)
- depth 1: [The Wait](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.100.md) (`STH_romulan_flavour.100`) <- **this event**
- depth 1: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1000.md) (`STH_romulan_flavour.1000`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1001.md) (`STH_romulan_flavour.1001`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) (`STH_romulan_flavour.1002`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) (`STH_romulan_flavour.1003`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1004.md) (`STH_romulan_flavour.1004`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
