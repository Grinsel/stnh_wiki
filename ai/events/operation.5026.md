# Remedy for Field Work

- **Type:** Event
- **ID:** `operation.5026`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5026](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Remedy for Field Work (text key `operation.5026.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Our research efforts have paid off, and remedies are being distributed to our drone operatives. The low-level toxins found in \[toxic_field_country.GetName\] habitats should no longer present any issues, and Operation \[event_target:toxic_field_operation.GetName\] may continue.

## Trigger Conditions

The event can only fire if:

- Target "toxic field operation" exists
- Target "toxic field country" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "toxic field operation":**
  - Set Espionage Operation Progress Locked: **no**
- **Target "toxic field country":**
  - Set country flag *"toxic_field_studied_by"*
  - *@root = true*

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

## Flags set by this event

`toxic_field_studied_by`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
