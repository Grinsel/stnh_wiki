# Samaritan Snare

- **Type:** Event
- **ID:** `STH_samaritan_snare_event.1`
- **Listed in:** [Events > STH_samaritan_snare_event](https://www.stnewhorizons.org/ai/events/groups/sth-samaritan-snare-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_samaritan_snare_event` (faction: generic, category: anomaly, 12 events)
- **Title:** Samaritan Snare (text key `STH_samaritan_snare_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_samaritanSnare1` ([image](https://www.stnewhorizons.org/pictures/samaritanSnare1.webp))
- **Source file:** `STH_anomaly_samaritanSnare.txt`

## Description

The \[Root.GetName\]'s sensors have locked onto the vessel. It is loaded to capacity with minerals and its engines appear dead. An automated distress signal loops every seventy-eight seconds.

Captain \[leader.GetName\] orders a channel open and introduces \[leader.GetHerHim\]self. A short, rotund alien appears on the viewscreen.

'Aha?' the alien replies.

'You have broadcast a distress signal, do you need assistance?'

'Aha?', the alien replies once again.

'What is the nature of your problem?' Captain \[leader.GetName\] asks impatiently.

'We are Pakled, our ship is the Mondor, look for things, things that makes our ship go again. You help repair perhaps?'

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **None of these:**
    - Country flag *"pakled_big_clans"* is set
    - Is Infester: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**
- **The leader:**
  - Remember this as target *"leader"*

## Options (2)

1. Send an away team.
2. We have no time for this.

## Option 1 of 2: Send an away team.

Button text key: `STH_samaritan_snare_event.1.a`

### Effects

- Trigger event [STH_samaritan_snare_event.2](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) after 35 days

### Triggers events

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) (`STH_samaritan_snare_event.2`)

## Option 2 of 2: We have no time for this.

Button text key: `STH_samaritan_snare_event.1.b`

### Effects

- **The owner:**
  - Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggers (1)

Events this event fires:

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) (`STH_samaritan_snare_event.2`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`) <- **this event**
- depth 1: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) (`STH_samaritan_snare_event.2`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.3.md) (`STH_samaritan_snare_event.3`)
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
