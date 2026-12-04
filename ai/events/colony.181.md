# colony.181

- **Type:** Event
- **ID:** `colony.181`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.181](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.181)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `colony_events.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"incoming_asteroid"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"asteroid_sighted_country"* is set
  - **The source:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: Asteroid Enemy
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Asteroid Sighted
    - **The planet:**
      - **Carrier Event:**
        - Id: Colony.182
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - **Reverse Has Relation Flag:**
        - Who: From
        - Flag: Asteroid Enemy
      - Country flag *"asteroid_sighted_country"* is set
    - **Pick a random owned planet:**
      - **Where:**
        - **The planet:**
          - Has Carrier Flag: Asteroid Sighted
      - **The planet:**
        - **Carrier Event:**
          - Id: Colony.182

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
