# Pirates defeated

- **Type:** Event
- **ID:** `STH_gomtuu.17`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.17](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Pirates defeated (text key `STH_gomtuu.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The attacking ships stood no chance against the combined firepower of Gomtuu and our fleet. With the ships destroyed we are free to talk to Gomtuu once again.

## Description variant 2 of 2

Clearly fed up of the ongoing attack, something inside Gomtuu snaps. A massive energy wave spreads out from the ancient ship obliterating its attackers. Gomtuu turns to face \[gomtuu_leader.GetName\] we can only hope that it doesn't hold a grudge.

## Options (3)

1. The pirates have been destroyed.
2. What will happen next?
3. Now is our chance to attack Gomtuu.

## Option 1 of 3: The pirates have been destroyed.

Button text key: `STH_gomtuu.17.a`

### Shows if

The option is only shown if:

- Country flag *"sth_gomtuu_defend"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gomtuu.18](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) after 2 days
- Set country flag *"sth_gomtuu_defend"*

### Triggers events

- [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`)

### Flags set

`sth_gomtuu_defend`

## Option 2 of 3: What will happen next?

Button text key: `STH_gomtuu.17.b`

### Shows if

The option is only shown if:

- Country flag *"sth_gomtuu_attack"* is set

### Effects

- Set country flag *"sth_gomtuu_attack"*
- **Randomly choose one of:**
  - **50:**
    - *Log: "gomtuu - no action"*
    - Trigger event [STH_gomtuu.18](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) after 2 days
  - **30:**
    - *Log: "gomtuu - Revenge"*
    - Trigger event [STH_gomtuu.19](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) after 2 days
  - **20:**
    - *Log: "gomtuu - Flees"*
    - Trigger event [STH_gomtuu.20](https://www.stnewhorizons.org/ai/events/STH_gomtuu.20.md) after 2 days

### Triggers events

- [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`)
- [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- [Gomtuu departs unhappy](https://www.stnewhorizons.org/ai/events/STH_gomtuu.20.md) (`STH_gomtuu.20`)

### Flags set

`sth_gomtuu_attack`

## Option 3 of 3: Now is our chance to attack Gomtuu.

Button text key: `STH_gomtuu.17.c`

### Shows if

The option is only shown if:

- Country flag *"sth_gomtuu_health_50"* is set

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_gomtuu.19](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) after 1 days
- **Target "gomtuu country":**
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - +0.5 Reduce Hp Percent

### Triggers events

- [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)

## Triggered By (1)

Events that fire this event:

- [`STH_gomtuu.14`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.14.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`) - from option 1, option 2
- [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`) - from option 2, option 3
- [Gomtuu departs unhappy](https://www.stnewhorizons.org/ai/events/STH_gomtuu.20.md) (`STH_gomtuu.20`) - from option 2

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`) <- **this event**

## Flags set by this event

`sth_gomtuu_attack`, `sth_gomtuu_defend`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
