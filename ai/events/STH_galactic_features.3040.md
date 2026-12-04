# You could stay forever...

- **Type:** Event
- **ID:** `STH_galactic_features.3040`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3040](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** You could stay forever... (text key `STH_galactic_features.3040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus2` ([image](https://www.stnewhorizons.org/pictures/nexus2.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The single glint from a red bauble brings back the memory of a life once led, the image of a mountainside and the red firey crackle of a ribbon echoing alongside the Christmas tinsel. \[veridian_ship_leader.GetName\] wonders if there is something else they should be doing.

## Options (2)

1. Remain in the embrace of the Nexus.
2. Break free of its hold.

## Option 1 of 2: Remain in the embrace of the Nexus.

Button text key: `STH_galactic_features.3040.a`

### Effects

- Set country flag *"generations_nexus_stuck"*
- Trigger event [STH_galactic_features.3045](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md)

### Triggers events

- [History Repeats itself](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) (`STH_galactic_features.3045`)

### Flags set

`generations_nexus_stuck`

## Option 2 of 2: Break free of its hold.

Button text key: `STH_galactic_features.3040.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"generations_nexus_tempted"* is set

### Effects

- Set country flag *"generations_nexus_escaped"*
- **If the following is true:**
  - Country flag *"leader_lost_to_nexus"* is set
- **Then do:**
  - Trigger event [STH_galactic_features.3041](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3041.md)
- **Otherwise:**
  - Trigger event [STH_galactic_features.3042](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md)
  - Set country flag *"generations_nexus_solo"*

### Triggers events

- [Who am I to argue with history?](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3041.md) (`STH_galactic_features.3041`)
- [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`)

### Flags set

`generations_nexus_escaped`, `generations_nexus_solo`

## Triggered By (1)

Events that fire this event:

- [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`) - via option 1 "It is so perfect.", option 2 "\[veridian_ship_leader.GetName\] could stay forever.", option 3 "Something... doesn't seem right."

## Triggers (3)

Events this event fires:

- [Who am I to argue with history?](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3041.md) (`STH_galactic_features.3041`) - from option 2
- [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`) - from option 2
- [History Repeats itself](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) (`STH_galactic_features.3045`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [So many things unfinished in our lives](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3037.md) (`STH_galactic_features.3037`)
- depth 3: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`)
- depth 4: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`)
- depth 5: [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`) <- **this event**

## Flags set by this event

`generations_nexus_escaped`, `generations_nexus_solo`, `generations_nexus_stuck`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
