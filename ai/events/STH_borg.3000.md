# STH_borg.3000

- **Type:** Event
- **ID:** `STH_borg.3000`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.3000](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.3000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- **None of the following:**
  - **The source:**
    - Is the same species as Target "undineSpecies"
- **FromFrom:**
  - Is an Assimilator empire
- **None of the following:**
  - Global flag *"assimilated_army"* is set
  - *@from = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"assimilated_army"* (5 days)
- **Randomly choose one of:**
  - **40:**
    - **FromFromFrom:**
      - **Create a new army:**
        - Name: Assimilated Forces
        - Owner: Root.Fromfrom
        - Species: Root.From
        - Type: Drone Army
    - **Modifier:**
      - `factor = 1.5`
      - **FromFrom:**
        - Has researched **A Perfect Unity: The Limbs of the Queen**
    - **Modifier:**
      - `factor = 1.25`
      - **FromFrom:**
        - Has Active Tradition: Nanotube Talon Enhancements
  - **60:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_army_killed_in_combat`

## Flags set by this event

`assimilated_army`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
