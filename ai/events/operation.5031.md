# Excess Noise Cancellation

- **Type:** Event
- **ID:** `operation.5031`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5031](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5031)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Excess Noise Cancellation (text key `operation.5031.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_sapient_AI` ([image](https://www.stnewhorizons.org/pictures/sapient_AI.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Our research efforts have paid off, and specifications for new shielding against electromagnetic interference are being distributed throughout our operative network in the \[excess_noise_country.GetName\]. Our efforts on Operation \[fromfromfrom.GetName\] should no longer be hindered by excess static.

## Trigger Conditions

The event can only fire if:

- Target "excess noise operation" exists
- Target "excess noise country" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "excess noise operation":**
  - Set Espionage Operation Progress Locked: **no**
- **Target "excess noise country":**
  - Set country flag *"excess_noise_studied_by"*
  - *@root = true*

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

## Flags set by this event

`excess_noise_studied_by`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
