# Memorial

- **Type:** Event
- **ID:** `STH_memorial_event.60`
- **Listed in:** [Events > STH_memorial_event](https://www.stnewhorizons.org/ai/events/groups/sth-memorial-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.60](https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_memorial_event` (faction: generic, category: anomaly, 14 events)
- **Title:** Memorial (text key `STH_memorial_event.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_memorial2` ([image](https://www.stnewhorizons.org/pictures/memorial2.webp))
- **Source file:** `STH_anomaly_memorial.txt`

## Description

More detailed scans of \[From.GetName\] have revealed the presence of what appears to be a memorial obelisk emitting neurogenic radiation.

The device appears to be designed to impart memories from remorseful alien soldiers who participated in a massacre of civilians on the world several centuries prior. The following is inscribed across its base:

'Words alone cannot convey the suffering.

Words alone cannot prevent what happened here from happening again.

Beyond words lies experience.

Beyond experience lies truth.

Make this truth your own.'

The monument appears to be partially malfunctioning.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Add deposit: **Faulty Tarakis Monument**
  - Remove modifier **"Unexplained Nightmares"**

## Options (3)

1. Leave the monument alone.
2. Repair the monument.
3. Destroy the monument.

## Option 1 of 3: Leave the monument alone.

Button text key: `STH_memorial_event.60.a`

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_memorial_event.70](https://www.stnewhorizons.org/ai/events/STH_memorial_event.70.md) after 36000 days (random delay up to 18000 days)
    - **50:**
      - Trigger event [STH_memorial_event.71](https://www.stnewhorizons.org/ai/events/STH_memorial_event.71.md) after 36000 days (random delay up to 18000 days)

### Triggers events

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.70.md) (`STH_memorial_event.70`)
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.71.md) (`STH_memorial_event.71`)

## Option 2 of 3: Repair the monument.

Button text key: `STH_memorial_event.60.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Energy Credits: Amount: at least 100

### Effects

- **The owner:**
  - Small Fixed Energy Cost: **yes**
  - Medium Scaling Unity Reward: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **85:**
      - Trigger event [STH_memorial_event.80](https://www.stnewhorizons.org/ai/events/STH_memorial_event.80.md) after 14 days (random delay up to 3 days)
    - **15:**
      - Trigger event [STH_memorial_event.81](https://www.stnewhorizons.org/ai/events/STH_memorial_event.81.md) after 14 days (random delay up to 3 days)

### Triggers events

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.80.md) (`STH_memorial_event.80`)
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.81.md) (`STH_memorial_event.81`)

## Option 3 of 3: Destroy the monument.

Button text key: `STH_memorial_event.60.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Energy Credits: Amount: at least 300

### Effects

- **The owner:**
  - Gain Energy Credits -300
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_memorial_event.90](https://www.stnewhorizons.org/ai/events/STH_memorial_event.90.md) after 14 days (random delay up to 3 days)
    - **25:**
      - Trigger event [STH_memorial_event.91](https://www.stnewhorizons.org/ai/events/STH_memorial_event.91.md) after 14 days (random delay up to 3 days)

### Triggers events

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.90.md) (`STH_memorial_event.90`)
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.91.md) (`STH_memorial_event.91`)

## Triggers (6)

Events this event fires:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.70.md) (`STH_memorial_event.70`) - from option 1
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.71.md) (`STH_memorial_event.71`) - from option 1
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.80.md) (`STH_memorial_event.80`) - from option 2
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.81.md) (`STH_memorial_event.81`) - from option 2
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.90.md) (`STH_memorial_event.90`) - from option 3
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.91.md) (`STH_memorial_event.91`) - from option 3

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.60.md) (`STH_memorial_event.60`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.60.md) (`STH_memorial_event.60`) <- **this event**
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.70.md) (`STH_memorial_event.70`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.71.md) (`STH_memorial_event.71`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.80.md) (`STH_memorial_event.80`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.81.md) (`STH_memorial_event.81`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.90.md) (`STH_memorial_event.90`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.91.md) (`STH_memorial_event.91`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.100.md) (`STH_memorial_event.100`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
