# Defector operation successfully completed

- **Type:** Event
- **ID:** `STH_war.48`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.48](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.48)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Defector operation successfully completed (text key `STH_war.48.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_war_events.txt`

## Description

We have successfully completed the operation and retrieved the defector from enemy territory, this will aid us in our war efforts. We should return our fleets to our space. We can now assign the newest member of our science team to work for us.

## Options (1)

1. Welcome

## Option 1 of 1: Welcome

Button text key: `STH_war.48.a`

### Effects

- Trigger event [STH_war.54](https://www.stnewhorizons.org/ai/events/STH_war.54.md) after 5 days
- Set country flag *"sth_war_defector_complete"* (1080 days)
- **The owner:**
  - Gain Influence +100, Engineering Research +5000
- Clear Global Event Target: Defector Species

### Triggers events

- [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)

### Flags set

`sth_war_defector_complete`

## Triggered By (2)

Events that fire this event:

- [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`) - via option 3 "Please join our science team."
- [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`) - via option 3 "We saved you, now you will join us!", option 4 "Fine, we will pay your demands."

## Triggers (1)

Events this event fires:

- [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`)
- depth 1: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`) <- **this event**
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)
- depth 3: [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)
- depth 3: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`)
- depth 4: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.45.md) (`STH_war.45`)
- depth 4: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`)
- depth 5: [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`)

## Flags set by this event

`sth_war_defector_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
