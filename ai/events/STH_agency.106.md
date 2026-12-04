# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_agency.106`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.106](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** The Borg Reclamation Project (text key `STH_agency.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgReclamation` ([image](https://www.stnewhorizons.org/pictures/borgReclamation.webp))
- **Source file:** `STH_agency_events.txt`

## Description

The \[From.GetName\]'s government has decided that they no longer wish to participate in the Borg Reclamation Project.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"ignoreBRP"* is set

## Options (3)

1. Understood.
2. Understood.
3. This does not concern us.

## Option 1 of 3: Understood.

Button text key: `sth_understood`

## Option 2 of 3: Understood.

Button text key: `sth_understood`

## Option 3 of 3: This does not concern us.

Button text key: `STH_agency.106.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"ignoreBRP"* (15 years)

### Flags set

`ignoreBRP`

## Flags set by this event

`ignoreBRP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
