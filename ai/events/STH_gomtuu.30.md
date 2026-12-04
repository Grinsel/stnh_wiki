# Gomtuu Defeats Pirates

- **Type:** Event
- **ID:** `STH_gomtuu.30`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.30](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu Defeats Pirates (text key `STH_gomtuu.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:GomtuuPlanet`
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

Gomtuu has come through its battle against the pirates, it will not have gone unnoticed that we did not come to its aid. We can only wonder what its next action will be, it could come today, tomorrow, we simply do not know.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_gomtuu_flees_unhappy"*
- *Log: "STH_gomtuu.30"*

## Options (1)

1. Let us hope for the best.

## Option 1 of 1: Let us hope for the best.

Button text key: `STH_gomtuu.30.a`

### Effects

- **Target "gomtuu fleet":**
  - Trigger event [STH_gomtuu.100](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md) after 7 days
  - Set Event Locked: **no**
- **The owner:**
  - Large Plus Fixed Engineering Reward: **yes**

### Triggers events

- [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md)

## Triggered By (1)

Events that fire this event:

- [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md)
- depth 4: [Gomtuu Defeats Pirates](https://www.stnewhorizons.org/ai/events/STH_gomtuu.30.md) (`STH_gomtuu.30`) <- **this event**

## Flags set by this event

`sth_gomtuu_flees_unhappy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
