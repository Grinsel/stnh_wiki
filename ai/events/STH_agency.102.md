# STH_agency.102

- **Type:** Event
- **ID:** `STH_agency.102`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.102](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_agency_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "borg reclamation project" exists
- Is the same as Target "borg reclamation project"
- **None of the following:**
  - **For any country where:**
    - Country flag *"BRP_member"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cleanupRemove_BRP"*
- Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`cleanupRemove_BRP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
