# pirate.20

- **Type:** Event
- **ID:** `pirate.20`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.20](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.20)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pirate_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"privateers_destroyed"* is set
- Target "young blood" exists
- Is the same as Target "young blood"
- The star system exists
- **The star system:**
  - Star flag *"pirate_home_system"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Fleet power: more than 1800
  - **The capital planet:**
    - Remember this as target *"target_capital"*
- **If the following is true:**
  - **Not:** Target "target capital" exists
- **Then do:**
  - Stop processing
- **Queue Actions:**
  - **Repeat:**
    - **Find Closest System:**
      - **Trigger:**
        - Id: Pirate.20.A
        - **Any System Planet:**
          - Is the same as Target "target capital"
      - **Found System:**
        - Move To: This
        - **Find Closest Planet:**
          - **Trigger:**
            - Id: Pirate.20.B
            - Is the same as Target "target capital"
          - **Found Planet:**
            - Move To: This
    - **Wait:**
      - +10 Duration
    - **Find Closest System:**
      - **Trigger:**
        - Id: Pirate.20.C
        - Star flag *"pirate_home_system"* is set
      - **Found System:**
        - Move To: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
