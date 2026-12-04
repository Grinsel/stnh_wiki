# factions.13

- **Type:** Event
- **ID:** `factions.13`
- **Listed in:** [Events > factions](https://www.stnewhorizons.org/ai/events/groups/factions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.13](https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `factions` (faction: generic, category: misc, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `faction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - **Is War Participant:**
      - Who: Root
      - Side: Attackers
  - **Then do:**
    - **The root scope:**
      - Set country flag *"entered_war_as_attacker"* (7200 days)
  - **Otherwise, if:**
    - **Is War Participant:**
      - Who: Root
      - Side: Defenders
  - **Then do:**
    - **The root scope:**
      - Set country flag *"entered_war_as_defender"* (7200 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_beginning`

## Flags set by this event

`entered_war_as_attacker`, `entered_war_as_defender`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
