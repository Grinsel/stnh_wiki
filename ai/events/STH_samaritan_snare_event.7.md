# Samaritan Snare

- **Type:** Event
- **ID:** `STH_samaritan_snare_event.7`
- **Listed in:** [Events > STH_samaritan_snare_event](https://www.stnewhorizons.org/ai/events/groups/sth-samaritan-snare-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_samaritan_snare_event` (faction: generic, category: anomaly, 12 events)
- **Title:** Samaritan Snare (text key `STH_samaritan_snare_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_samaritanSnare1` ([image](https://www.stnewhorizons.org/pictures/samaritanSnare1.webp))
- **Source file:** `STH_anomaly_samaritanSnare.txt`

## Description

'You Pakled are... not stupid.' says the First Officer to the Pakled Captain on the \[Root.GetName\]'s viewscreen. The Pakled Captain pauses for a moment.

'No. No we are not stupid.' he replies.

'You have out-thought and defeated us. You have our Captain. We respect your strength and cunning.'

'Yes, we are STRONG and cu...cunning!' the Pakled agrees.

'Well then, we give you all our Dilithium and the contents of our data banks, in exchange for our Captain. Lower your shields and we will beam them over to you.'

The Pakled vessel lowers its shields, and moments later Captain \[leader.GetName\] is safely aboard the \[Root.GetName\]. With no intention of paying the ransom, the \[Root.GetName\] leaves the area.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"leader"*

## Options (1)

1. That could have gone better.

## Option 1 of 1: That could have gone better.

Button text key: `STH_samaritan_snare_event.7.a`

### Effects

- **The owner:**
  - Medium Fixed Influence Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.6.md) (`STH_samaritan_snare_event.6`) - via option 1 "Attempt to trick the Pakled."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`)
- depth 1: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) (`STH_samaritan_snare_event.2`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.3.md) (`STH_samaritan_snare_event.3`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.4.md) (`STH_samaritan_snare_event.4`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.5.md) (`STH_samaritan_snare_event.5`)
- depth 3: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.6.md) (`STH_samaritan_snare_event.6`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.10.md) (`STH_samaritan_snare_event.10`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.7.md) (`STH_samaritan_snare_event.7`) <- **this event**
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.8.md) (`STH_samaritan_snare_event.8`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.9.md) (`STH_samaritan_snare_event.9`)
- depth 5: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.11.md) (`STH_samaritan_snare_event.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
