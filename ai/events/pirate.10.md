# The Pirate Haven

- **Type:** Event
- **ID:** `pirate.10`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.10](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.10)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** The Pirate Haven (text key `pirate.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_pirate_armada` ([image](https://www.stnewhorizons.org/pictures/pirate_armada.webp))
- **Source file:** `pirate_events.txt`

## Description

The \[Root.GetName\] reports that the fleet has encountered a significant pirate presence in the \[From.GetName\] system.

Judging by preliminary scans of the immense ships and the stations harboring them, this is a historical pirate port. It has likely been in uninterrupted operation since whatever ancient era it was that first spawned these thieving marauders.

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The source:**
  - Star flag *"pirate_home_system"* is set
  - **For any fleet in system where:**
    - Fleet flag *"pirate_home_system_fleet"* is set
- **None of the following:**
  - **The owner:**
    - Country flag *"privateers_found"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"privateers_found"*

## Options (2)

1. Piracy is an indiscriminate threat.
2. We strike at the heart of this malice.

## Option 1 of 2: Piracy is an indiscriminate threat.

Button text key: `pirate.10.a.nobirth`

### Shows if

The option is only shown if:

- **None of these:**
  - **The owner:**
    - Country flag *"birth_of_piracy"* is set
  - **For any country where:**
    - Country type is **Pirate**
    - Has communications with The root scope -> The owner

## Option 2 of 2: We strike at the heart of this malice.

Button text key: `pirate.10.a.birth`

### Shows if

The option is only shown if:

- **Any one of:**
  - **The owner:**
    - Country flag *"birth_of_piracy"* is set
  - **For any country where:**
    - Country type is **Pirate**
    - Has communications with The root scope -> The owner

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Flags set by this event

`privateers_found`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
