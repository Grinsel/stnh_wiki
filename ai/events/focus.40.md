# focus.40

- **Type:** Event
- **ID:** `focus.40`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.40](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `focus` (faction: generic, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `focus_events_1.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"swarm_30_research"* is set
- **FROMFROM:**
  - System Has Dyson Swarm: **yes**
  - **Any System Planet:**
    - Is Star: **yes**
    - **Any one of:**
      - Has Physics Research: Amount: at least 30
      - Has Society Research: Amount: at least 30
      - Has Engineering Research: Amount: at least 30

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"swarm_30_research"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_megastructure_built`

## Flags set by this event

`swarm_30_research`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
