# Transporting

- **Type:** Event
- **ID:** `STH_the_royale.19`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.19](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.19)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** Transporting (text key `STH_the_royale.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeath` ([image](https://www.stnewhorizons.org/pictures/leaderDeath.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

With the interference that initially blocked even communications still present, the transport signal fluctuates violently. With the signal weakening the transport operator tries desperately to boost it, but it is no use. The away team is gone.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **no**
- **Target "the royal leader":**
  - **Kill leader:**
    - Show Notification: **yes**

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_the_royale.19.a`

## Triggered By (1)

Events that fire this event:

- [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.14.md) (`STH_the_royale.14`) - via option 2 "Try to beam out from the structure."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md) (`STH_the_royale.11`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) (`STH_the_royale.12`)
- depth 3: [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.13.md) (`STH_the_royale.13`)
- depth 4: [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.14.md) (`STH_the_royale.14`)
- depth 5: [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.19.md) (`STH_the_royale.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
