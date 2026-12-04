# STH_undine_mechanics.6004

- **Type:** Event
- **ID:** `STH_undine_mechanics.6004`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.6004](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.6004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- **This:**
  - Is Undine Empire: **no**
- **The source's source:**
  - Has adopted tradition **The Weak Shall Perish**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - **FromFromFrom:**
      - **Create a new army:**
        - Name: Infested Organics
        - Owner: Root.Fromfrom
        - Species: Root.From
        - Type: Infested Army
  - **50:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_army_killed_in_combat`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
