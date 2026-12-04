# Three Year Mission 3: Distress Call

- **Type:** Event
- **ID:** `STH_expedition_3.81`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.81](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.81)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Distress Call (text key `STH_expedition.81.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

Arriving at the source of the distress call near the team has come across a passenger transport in trouble.

Answering the hail, the \[Root.Owner.GetCaptainTitle\] of the freighter appears disheveled and injured.

'Thank you for answering our distress call, \[Root.Owner.GetCaptainTitle\]. We're carrying passengers on a tour of the system, our warp drive was damaged in an Ion storm.

An engineering team dispatched to the vessel is quickly able to repair the ship's engines.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (3)

1. Continue the mission.
2. We cannot help.
3. They don't deserve our help.

## Option 1 of 3: Continue the mission.

Button text key: `STH_expedition.81.a`

### Effects

- Trigger event [STH_expedition_3.82](https://www.stnewhorizons.org/ai/events/STH_expedition_3.82.md) after 2 days

### Triggers events

- [Three Year Mission 3: Freighter saved](https://www.stnewhorizons.org/ai/events/STH_expedition_3.82.md) (`STH_expedition_3.82`)

## Option 2 of 3: We cannot help.

Button text key: `STH_expedition.81.b`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- Small Fixed Unity Cost: **yes**
- Trigger event [STH_expedition_3.83](https://www.stnewhorizons.org/ai/events/STH_expedition_3.83.md) after 2 days

### Triggers events

- [Three Year Mission 3: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_3.83.md) (`STH_expedition_3.83`)

## Option 3 of 3: They don't deserve our help.

Button text key: `STH_expedition.81.c`

### Shows if

The option is only shown if:

- Is not Xenophile

### Effects

- Trigger event [STH_expedition_3.83](https://www.stnewhorizons.org/ai/events/STH_expedition_3.83.md) after 2 days

### Triggers events

- [Three Year Mission 3: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_3.83.md) (`STH_expedition_3.83`)

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md) - via its own effects (not a specific option)
- [`STH_expedition_3.61`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.61.md) - via its own effects (not a specific option)
- [`STH_expedition_3.62`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.62.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Three Year Mission 3: Freighter saved](https://www.stnewhorizons.org/ai/events/STH_expedition_3.82.md) (`STH_expedition_3.82`) - from option 1
- [Three Year Mission 3: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_3.83.md) (`STH_expedition_3.83`) - from option 2, option 3

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md)
- depth 5: [Three Year Mission 3: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_3.81.md) (`STH_expedition_3.81`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
