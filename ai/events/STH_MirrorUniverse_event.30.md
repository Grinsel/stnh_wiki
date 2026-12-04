# Alien Hijack

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.30`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.30](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Alien Hijack (text key `STH_MirrorUniverse_event.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alien_mutiny` ([image](https://www.stnewhorizons.org/pictures/alien_mutiny.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

The alien members of the Defiant's crew have stormed the Bridge and Engineering, and they have taken control of the ship. They are going to deliver the Defiant to the Rebellion, so that the Rebels can launch a final attack against the the \[terran_empire.GetName\] and finally free themselves from tyranny.

\[defiant_leader.GetName\] and the rest of the crew outnumber the alien crew considerably, but they have cemented their foothold on the Bridge by stationing the majority of their people there so that storming it will be risky. Retaking Engineering, however, might be easier, as they have even less crew there, and once control has been regained, \[defiant_leader.GetName\] can use the ship's computer to retake control of the ship.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- **For any owned ship where:**
  - Ship flag *"USS_Defiant"* is set

## Options (2)

1. Storm the Bridge!
2. Capture Engineering!

## Option 1 of 2: Storm the Bridge!

Button text key: `STH_MirrorUniverse_event.30.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_MirrorUniverse_event.31](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md)
    - **60:**
      - Trigger event [STH_MirrorUniverse_event.32](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.32.md)

### Triggers events

- [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`)
- [Alien Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.32.md) (`STH_MirrorUniverse_event.32`)

## Option 2 of 2: Capture Engineering!

Button text key: `STH_MirrorUniverse_event.30.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Trigger event [STH_MirrorUniverse_event.33](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md)
    - **80:**
      - Trigger event [STH_MirrorUniverse_event.34](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.34.md)

### Triggers events

- [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`)
- [Alien Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.34.md) (`STH_MirrorUniverse_event.34`)

## Triggered By (2)

Events that fire this event:

- [Dented Morale](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md) (`STH_MirrorUniverse_event.18`) - via option 1 "We need this technology!"
- [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`) - via option 1 "The Rebellion will be crushed!"

## Triggers (4)

Events this event fires:

- [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`) - from option 1
- [Alien Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.32.md) (`STH_MirrorUniverse_event.32`) - from option 1
- [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`) - from option 2
- [Alien Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.34.md) (`STH_MirrorUniverse_event.34`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Dented Morale](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md) (`STH_MirrorUniverse_event.18`)
- depth 3: [Alien Hijack](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) (`STH_MirrorUniverse_event.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
