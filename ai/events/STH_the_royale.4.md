# Stuck inside

- **Type:** Event
- **ID:** `STH_the_royale.4`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.4](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** Stuck inside (text key `STH_the_royale.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_human_in_bed` ([image](https://www.stnewhorizons.org/pictures/human_in_bed.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

With no escape in sight, the away team focuses its efforts on other floors of the structure in an effort to finding some sort of power source that is used in blocking both communications and their escape.

In one of the upper levels, they stumble across the remains of a human male who has with him a book of some sort and in between the book pages they find a handwritten note. \[the_royal_leader.GetName\] orders team members to read through the note and skim through the book in the hopes of getting additional information about the place. The book is titled the Hotel Royale.

## Options (1)

1. Examine the note and the book.

## Option 1 of 1: Examine the note and the book.

Button text key: `STH_the_royale.4.a`

### Effects

- Trigger event [STH_the_royale.5](https://www.stnewhorizons.org/ai/events/STH_the_royale.5.md) after 10 days

### Triggers events

- [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.5.md) (`STH_the_royale.5`)

## Triggered By (1)

Events that fire this event:

- [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.3.md) (`STH_the_royale.3`) - via option 1 "Try to find a way to re-establish communications."

## Triggers (1)

Events this event fires:

- [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.5.md) (`STH_the_royale.5`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.2.md) (`STH_the_royale.2`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.3.md) (`STH_the_royale.3`)
- depth 3: [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.4.md) (`STH_the_royale.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
