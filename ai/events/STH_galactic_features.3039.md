# Time has no meaning there

- **Type:** Event
- **ID:** `STH_galactic_features.3039`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3039](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3039)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Time has no meaning there (text key `STH_galactic_features.3039.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus2` ([image](https://www.stnewhorizons.org/pictures/nexus2.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

As the lights dance back and forth invitingly and the sound of carols can be heard mixed with the welcoming chorus of laughter and love, \[veridian_ship_leader.GetName\] cannot imagine a time when they felt happier or more content.

## Options (3)

1. It is so perfect.
2. \[veridian_ship_leader.GetName\] could stay forever.
3. Something... doesn't seem right.

## Option 1 of 3: It is so perfect.

Button text key: `STH_galactic_features.3038.c`

### Effects

- Set country flag *"generations_nexus_tempted"*
- Trigger event [STH_galactic_features.3040](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md)

### Triggers events

- [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)

### Flags set

`generations_nexus_tempted`

## Option 2 of 3: \[veridian_ship_leader.GetName\] could stay forever.

Button text key: `STH_galactic_features.3038.b`

### Effects

- Set country flag *"generations_nexus_tempted"*
- Trigger event [STH_galactic_features.3040](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md)

### Triggers events

- [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)

### Flags set

`generations_nexus_tempted`

## Option 3 of 3: Something... doesn't seem right.

Button text key: `STH_galactic_features.3038.a`

### Effects

- Set country flag *"generations_nexus_refused"*
- Trigger event [STH_galactic_features.3040](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md)

### Triggers events

- [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)

### Flags set

`generations_nexus_refused`

## Triggered By (1)

Events that fire this event:

- [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`) - via option 1 "Something... doesn't seem right.", option 2 "\[veridian_ship_leader.GetName\] could stay forever.", option 3 "It is so perfect."

## Triggers (1)

Events this event fires:

- [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [So many things unfinished in our lives](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3037.md) (`STH_galactic_features.3037`)
- depth 3: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`)
- depth 4: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`) <- **this event**

## Flags set by this event

`generations_nexus_refused`, `generations_nexus_tempted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
