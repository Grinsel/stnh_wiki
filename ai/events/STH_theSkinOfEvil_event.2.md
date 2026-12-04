# Skin of Evil

- **Type:** Event
- **ID:** `STH_theSkinOfEvil_event.2`
- **Listed in:** [Events > STH_theSkinOfEvil_fail](https://www.stnewhorizons.org/ai/events/groups/sth-theskinofevil-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSkinOfEvil_fail` (faction: generic, category: anomaly, 13 events)
- **Title:** Skin of Evil (text key `STH_theSkinOfEvil_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSkinOfEvil4` ([image](https://www.stnewhorizons.org/pictures/theSkinOfEvil4.webp))
- **Source file:** `STH_anomaly_theSkinOfEvil.txt`

## Description

'You sound like those I once merged with' says the being, in a contemplating tone. 'They claimed to come in peace too... they talked about enlightenment and goodness. But they left everything else here, the garbage, the grudges, the hatred. It stayed, within me.'

The being identifies itself as Armus. While at first it appeared dangerous, Captain \[Root.GetLeaderName\] now sees a measure of sadness about it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shipCaptain"*

## Options (3)

1. We are sorry for your pain.
2. Are you angry because you could never belong with them?
3. Without sadness there is no context to happiness...

## Option 1 of 3: We are sorry for your pain.

Button text key: `STH_theSkinOfEvil_event.2.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theSkinOfEvil_event.6](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.6.md)

### Triggers events

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.6.md) (`STH_theSkinOfEvil_event.6`)

## Option 2 of 3: Are you angry because you could never belong with them?

Button text key: `STH_theSkinOfEvil_event.2.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theSkinOfEvil_event.4](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.4.md)

### Triggers events

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.4.md) (`STH_theSkinOfEvil_event.4`)

## Option 3 of 3: Without sadness there is no context to happiness...

Button text key: `STH_theSkinOfEvil_event.2.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theSkinOfEvil_event.5](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.5.md)

### Triggers events

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.5.md) (`STH_theSkinOfEvil_event.5`)

## Triggered By (1)

Events that fire this event:

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`) - via option 1 "We greet you in the name of the \[Root.Owner.GetName\]. Who are you?"

## Triggers (3)

Events this event fires:

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.4.md) (`STH_theSkinOfEvil_event.4`) - from option 2
- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.5.md) (`STH_theSkinOfEvil_event.5`) - from option 3
- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.6.md) (`STH_theSkinOfEvil_event.6`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.10.md) (`STH_theSkinOfEvil_event.10`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.11.md) (`STH_theSkinOfEvil_event.11`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.2.md) (`STH_theSkinOfEvil_event.2`) <- **this event**
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.3.md) (`STH_theSkinOfEvil_event.3`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.9.md) (`STH_theSkinOfEvil_event.9`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.4.md) (`STH_theSkinOfEvil_event.4`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.5.md) (`STH_theSkinOfEvil_event.5`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.6.md) (`STH_theSkinOfEvil_event.6`)
- depth 3: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.7.md) (`STH_theSkinOfEvil_event.7`)
- depth 3: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.8.md) (`STH_theSkinOfEvil_event.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
