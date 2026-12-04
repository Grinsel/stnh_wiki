# Disease outbreak now a Pandemic

- **Type:** Event
- **ID:** `STH_disease.1006`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1006](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1006)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Disease outbreak now a Pandemic (text key `STH_disease.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

The plague outbreak that is spreading across \[Root.GetName\] has now been upgraded to Pandemic Level, with further intervention required to halt the spread and prevent the loss of life.

## Trigger Conditions

The event can only fire if:

- Current Situation Approach: Leave to local authorities OR Current Situation Approach: Fund additional support for hospitals

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- +30 Add Situation Progress
- Set Situation Flag: Disease Pandemic

## Options (3)

1. Send in a Medical Team.
2. Send in a Nursing Team.
3. Send in a Nursing Team.

## Option 1 of 3: Send in a Medical Team.

Button text key: `STH_disease.1006.a`

## Option 2 of 3: Send in a Nursing Team.

Button text key: `STH_disease.1006.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Cordrazine: Amount: at least 75
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Is Medical Leader: **yes**

### Effects

- **The owner:**
  - Gain Cordrazine -75
  - **Enable special project:**
    - Name: Send Task Force to tackle Pandemic
    - Location: Root.Target

## Option 3 of 3: Send in a Nursing Team.

Button text key: `STH_disease.1006.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Cordrazine: Amount: at least 50
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Has trait **Nurse**

### Effects

- **The owner:**
  - Gain Cordrazine -50
  - **Enable special project:**
    - Name: Send Task Force to tackle Pandemic
    - Location: Root.Target

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
