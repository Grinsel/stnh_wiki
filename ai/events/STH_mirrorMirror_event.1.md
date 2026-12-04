# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.1`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror1` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror1.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

Captain \[Root.GetLeaderName\] and the away team beam down from \[From.GetName\] to explore the planet. Interesting mineral compositions seem to warrant further study, however the approaching ion storm forces the away team to return to the ship before the geological analysis can be completed.

With the rapidly increasing interference, the transporter chief very nearly loses the away team's transporter patterns, but is fortunately able to beam captain \[Root.GetLeaderName\] and the away team up to the \[Root.GetFleetName\] safely.

Following their return, Captain \[Root.GetLeaderName\] and the members of the away team appear to be acting strangely, becoming angry and indeed violent towards other crew members with little provocation.

The Executive Officer has become concerned that there may be something wrong with the away team and believes that they should be examined by the ship's doctor, justifying the away team's actions as the result of extensive time spent in deep space.

## Options (2)

1. Force the Captain and away team to go to sickbay.
2. Ignore behaviour and assume nothing is wrong.

## Option 1 of 2: Force the Captain and away team to go to sickbay.

Button text key: `STH_mirrorMirror_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_mirrorMirror_event.2](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) after 2 days

### Triggers events

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`)

## Option 2 of 2: Ignore behaviour and assume nothing is wrong.

Button text key: `STH_mirrorMirror_event.1.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_mirrorMirror_event.3](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.3.md) after 2 days
    - **50:**
      - Trigger event [STH_mirrorMirror_event.4](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.4.md) after 2 days

### Triggers events

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.3.md) (`STH_mirrorMirror_event.3`)
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.4.md) (`STH_mirrorMirror_event.4`)

## Triggered By (1)

Events that fire this event:

- [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`) - from option 1
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.3.md) (`STH_mirrorMirror_event.3`) - from option 2
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.4.md) (`STH_mirrorMirror_event.4`) - from option 2

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
