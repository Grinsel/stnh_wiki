# The structure on the surface

- **Type:** Event
- **ID:** `STH_the_royale.12`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.12](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** The structure on the surface (text key `STH_the_royale.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_the_royale_gaming1` ([image](https://www.stnewhorizons.org/pictures/the_royale_gaming1.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

Upon entering the structure the away team notices that it is inhabited by several sentient bipedal creatures most of which seem to be preoccupied with some sort of games. On the other side of a long table there is a creature standing who welcomes the away team to something called Hotel Royale and offers them some currency apparently used in said games.

The away team spends time analysing and interacting with the bipedal creatures collecting as much information as possible from them. After being satisfied with the data collected the away team leader \[the_royal_leader.GetName\] tries to contact the ship, but is unable to get trough to it. Also any attempt the away team members make to try to exit from the door which they came just lead straight back to the same scenario and hand weapons seem ineffective as well in breaching a hole to the walls.

It would appear that we are stuck here for sometime now.

## Options (2)

1. Try to find a way to re-establish communications.
2. Abandon the away team to their fate and leave.

## Option 1 of 2: Try to find a way to re-establish communications.

Button text key: `STH_the_royale.12.a`

### Effects

- Trigger event [STH_the_royale.13](https://www.stnewhorizons.org/ai/events/STH_the_royale.13.md) after 15 days

### Triggers events

- [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.13.md) (`STH_the_royale.13`)

## Option 2 of 2: Abandon the away team to their fate and leave.

Button text key: `STH_the_royale.12.b`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **Target "the royal leader":**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md) (`STH_the_royale.11`) - via option 1 "Send an away team to find out what is inside."

## Triggers (1)

Events this event fires:

- [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.13.md) (`STH_the_royale.13`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md) (`STH_the_royale.11`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) (`STH_the_royale.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
