# paragon.500

- **Type:** Event
- **ID:** `paragon.500`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.500](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"election_under_way"*
- **For every owned leader:**
  - **If the following is true:**
    - Is Councilor: **yes**
    - Is not the ruler
  - **Then do:**
    - Set leader flag *"councilor_at_election_start"*
  - **Otherwise:**
    - Remove leader flag *"councilor_at_election_start"*
- **If the following is true:**
  - ruler exists
- **Then do:**
  - **Ruler:**
    - Set leader flag *"ruler_at_election_start"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_election_started`

## Flags set by this event

`councilor_at_election_start`, `election_under_way`, `ruler_at_election_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
