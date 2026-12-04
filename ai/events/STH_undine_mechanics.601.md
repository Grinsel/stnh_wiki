# STH_undine_mechanics.601

- **Type:** Event
- **ID:** `STH_undine_mechanics.601`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.601](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.601)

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

- The source exists
- **The source:**
  - Country flag *"incoming_macro"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"macro_sighted_country"* is set
  - **The source:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: Macro Enemy
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Macro Sighted
    - **The planet:**
      - **Carrier Event:**
        - Id: STH Undine Mechanics.554
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - **Reverse Has Relation Flag:**
        - Who: From
        - Flag: Macro Enemy
      - Country flag *"macro_sighted_country"* is set
    - **Pick a random owned planet:**
      - **Where:**
        - **The planet:**
          - Has Carrier Flag: Macro Sighted
      - **The planet:**
        - **Carrier Event:**
          - Id: STH Undine Mechanics.602

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
