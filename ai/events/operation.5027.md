# Toxic Field Work Persists

- **Type:** Event
- **ID:** `operation.5027`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5027](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5027)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Toxic Field Work Persists (text key `operation.5027.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_toxic` ([image](https://www.stnewhorizons.org/pictures/toxic_planet.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Our window of opportunity inside the \[toxic_field_country.GetName\] has closed, leaving our operative drones visibly affected by their environment. Operation \[fromfromfrom.GetName\] may continue, but we must work carefully lest our allergies arouse suspicion.

## Trigger Conditions

The event can only fire if:

- Target "toxic field operation" exists
- Target "toxic field country" exists
- **Target "toxic field country":**
  - **None of the following:**
    - Country flag *"toxic_field_studied_by"* is set
    - *@root = true*

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `ACKNOWLEDGED`

### Effects

- ***Behind the scenes:***
  - **Target "toxic field operation":**
    - Set Espionage Operation Progress Locked: **no**
    - **Target:**
      - Set country flag *"toxic_field_studied_by"*
      - *@root = true*
  - **Target "toxic field operation.spynetwork":**
    - Apply modifier **"Toxic Field Work"** for 920 days

### Flags set

`toxic_field_studied_by`

## Flags set by this event

`toxic_field_studied_by`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
