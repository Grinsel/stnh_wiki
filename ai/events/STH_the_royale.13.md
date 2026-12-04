# Stuck inside

- **Type:** Event
- **ID:** `STH_the_royale.13`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.13](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.13)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** Stuck inside (text key `STH_the_royale.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_human_in_bed` ([image](https://www.stnewhorizons.org/pictures/human_in_bed.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

With no escape in sight, the away team focuses its efforts on other floors of the structure in and effort to find somesort of power source etc. that is blocking both communications and their escape.

In one of the upper levels, they stumble across the remains of a bipedal humanoid that has with it some sort of archive of written notes mostly produced with a machine. Between the machine-typed notes they also discover a handwritten note.

\[the_royal_leader.GetName\] orders team members to begin translating the notes the best they can in order to see if it could help them understand the situation. With the handwritten one getting first focus, as the team leader suspects it was produced by the deceased humanoid personally at the site.

## Options (1)

1. Attempt to translate the notes.

## Option 1 of 1: Attempt to translate the notes.

Button text key: `STH_the_royale.13.a`

### Effects

- Trigger event [STH_the_royale.14](https://www.stnewhorizons.org/ai/events/STH_the_royale.14.md) after 15 days

### Triggers events

- [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.14.md) (`STH_the_royale.14`)

## Triggered By (1)

Events that fire this event:

- [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) (`STH_the_royale.12`) - via option 1 "Try to find a way to re-establish communications."

## Triggers (1)

Events this event fires:

- [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.14.md) (`STH_the_royale.14`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md) (`STH_the_royale.11`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) (`STH_the_royale.12`)
- depth 3: [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.13.md) (`STH_the_royale.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
