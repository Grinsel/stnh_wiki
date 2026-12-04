# paragon.501

- **Type:** Event
- **ID:** `paragon.501`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.501](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.501)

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

- **If the following is true:**
  - Has authority type **Democratic**
  - ruler exists
  - **Ruler:**
    - **Not:** Leader flag *"ruler_at_election_start"* is set
- **Then do:**
  - Set Government Cooldown: **no**
  - Reset Policy Cooldowns: **yes**
- Remove country flag *"election_under_way"*
- **For every owned leader:**
  - Remove leader flag *"councilor_at_election_start"*
  - Remove leader flag *"ruler_at_election_start"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_election_ended`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
