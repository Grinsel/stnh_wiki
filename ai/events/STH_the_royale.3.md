# The structure on the surface

- **Type:** Event
- **ID:** `STH_the_royale.3`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.3](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** The structure on the surface (text key `STH_the_royale.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_the_royale_gaming1` ([image](https://www.stnewhorizons.org/pictures/the_royale_gaming1.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

Upon entering the structure, the away team notices that it is inhabited by several humans dressed in very old-fashioned clothes, most of whom seem to be preoccupied with some sort of games. On the other side of a long desk, there is a more formally dressed human who is member of the staff here. He welcomes the away team to something called Hotel Royale and offers them some currency used in the games.

The away team spends some time analysing and interacting with the humans, collecting as much information as possible from them. After being satisfied with the data collected, the away team leader \[the_royal_leader.GetName\] tries to contact the ship, but cannot get through to it. And what is worse any attempt the away team members make to try to exit from the door they came in just leads straight back to the same scenario. Even hand weapons seem ineffective in breaching a hole in the walls.

It would appear that we are stuck here for some time now.

## Options (2)

1. Try to find a way to re-establish communications.
2. Abandon the away team to their fate and leave.

## Option 1 of 2: Try to find a way to re-establish communications.

Button text key: `STH_the_royale.3.a`

### Effects

- Trigger event [STH_the_royale.4](https://www.stnewhorizons.org/ai/events/STH_the_royale.4.md) after 15 days

### Triggers events

- [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.4.md) (`STH_the_royale.4`)

## Option 2 of 2: Abandon the away team to their fate and leave.

Button text key: `STH_the_royale.3.b`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **Target "the royal leader":**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.2.md) (`STH_the_royale.2`) - via option 1 "Send an away team to find out what is inside."

## Triggers (1)

Events this event fires:

- [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.4.md) (`STH_the_royale.4`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.2.md) (`STH_the_royale.2`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.3.md) (`STH_the_royale.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
