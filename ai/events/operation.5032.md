# Excess Noise Persists

- **Type:** Event
- **ID:** `operation.5032`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5032](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5032)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Excess Noise Persists (text key `operation.5032.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_sapient_AI` ([image](https://www.stnewhorizons.org/pictures/sapient_AI.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Electrostatic noise in the \[excess_noise_country.GetName\] has now caused irreparable data loss amongst some of our drones. Operation \[event_target:excess_noise_operation.GetName\] may continue, but our efforts are being hindered - such is the scale of backlogged demands upon our data validation processes.

## Trigger Conditions

The event can only fire if:

- Target "excess noise operation" exists
- Target "excess noise country" exists

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `ACKNOWLEDGED`

### Effects

- **Target "excess noise operation":**
  - Set Espionage Operation Progress Locked: **no**
  - **Target:**
    - Set country flag *"excess_noise_studied_by"*
    - *@root = true*
- **Target "excess noise operation.spynetwork":**
  - Apply modifier **"Excess Noise"** for 920 days

### Flags set

`excess_noise_studied_by`

## Flags set by this event

`excess_noise_studied_by`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
