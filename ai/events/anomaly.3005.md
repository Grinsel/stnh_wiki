# Gilded Cage

- **Type:** Event
- **ID:** `anomaly.3005`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3005](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3005)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Gilded Cage (text key `anomaly.3005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The mineral construct is, for lack of a better term, a room.

Made out of the same type of minerals in common use in the \[Root.Owner.GetName\], the construct is a hollow icosidodecahedron. Resonance scans indicate that it is mostly hollow, and was likely inhabited at some point in time. Unlike its pristine exterior, the interior is in complete disarray, possibly the result of an intentional act of sabotage.

Science Officer \[Root.GetLeaderName\] reports that this makes it difficult to learn anything of value from the construct's insides, but stresses that the engineering techniques involved in creating the outer shell, eminently capable of withstanding the stresses of deep space, must have been tremendously advanced.

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **The leader:**
  - +100 Add Experience
  - Gain trait: **Expertise: Voidcraft**
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Gilded Cage](https://www.stnewhorizons.org/ai/events/anomaly.3005.md) (`anomaly.3005`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
