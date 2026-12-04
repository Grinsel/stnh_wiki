# Samaritan Snare

- **Type:** Event
- **ID:** `STH_samaritan_snare_event.3`
- **Listed in:** [Events > STH_samaritan_snare_event](https://www.stnewhorizons.org/ai/events/groups/sth-samaritan-snare-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_samaritan_snare_event` (faction: generic, category: anomaly, 12 events)
- **Title:** Samaritan Snare (text key `STH_samaritan_snare_event.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_samaritanSnare1` ([image](https://www.stnewhorizons.org/pictures/samaritanSnare1.webp))
- **Source file:** `STH_anomaly_samaritanSnare.txt`

## Description

The \[Root.GetName\]'s transporter chief beams Captain \[leader.GetName\] and the repair crew back aboard, penetrating a hastily configured dampening field set in place by the Pakled.

After several transmissions demanding the return of the repair crew the Pakled vessel attempts to attack the \[Root.GetName\]. The damage to the vessel is extensive despite the repairs however, and the vessel explodes following the rupturing of their primary disruptor induction coils.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"leader"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_samaritan_snare_event.3.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) (`STH_samaritan_snare_event.2`) - via option 1 "Beam the Captain back."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`)
- depth 1: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) (`STH_samaritan_snare_event.2`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.3.md) (`STH_samaritan_snare_event.3`) <- **this event**
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.4.md) (`STH_samaritan_snare_event.4`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.5.md) (`STH_samaritan_snare_event.5`)
- depth 3: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.6.md) (`STH_samaritan_snare_event.6`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.10.md) (`STH_samaritan_snare_event.10`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.7.md) (`STH_samaritan_snare_event.7`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.8.md) (`STH_samaritan_snare_event.8`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.9.md) (`STH_samaritan_snare_event.9`)
- depth 5: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.11.md) (`STH_samaritan_snare_event.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
