# observation.1400

- **Type:** Event
- **ID:** `observation.1400`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1400](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1400)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `observation_events.txt`

## Trigger Conditions

The event can only fire if:

- **All of:**
  - Canon Mode Activated: **yes**
  - **The owner:**
    - Country flag *"evora_regency"* is set OR Country flag *"ocampan_commonwealth"* is set
- **The owner:**
  - **Not:** Country flag *"observation_1400_fired"* is set
  - Has Blocked Random Devastating Pre Ftl Events: **no**
  - Has Pre Ftl Age: Atomic Age OR Has Pre Ftl Age: Early Space Age
  - **Any one of:**
    - **The owner -> The capital planet:**
      - Has Observation Outpost: **yes**
    - **Not:** Global flag *"nuclear_war_pre_ftl_global"* is set
  - **The capital planet:**
    - Is Artificial: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_1400_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **Randomly choose one of:**
      - **10:**
        - **The planet:**
          - **Carrier Event:**
            - Id: Observation.1401
        - **Modifier:**
          - `factor = 0`
          - Canon Mode Activated: **yes**
          - **The owner:**
            - Country flag *"evora_regency"* is set OR Country flag *"ocampan_commonwealth"* is set
        - **Modifier:**
          - `factor = 0.5`
          - **The owner:**
            - Is not Militarist
      - **45:**
        - **The planet:**
          - **Carrier Event:**
            - Id: Observation.1403
        - **Modifier:**
          - `factor = 0`
          - Canon Mode Activated: **yes**
          - **The owner:**
            - Country flag *"evora_regency"* is set OR Country flag *"ocampan_commonwealth"* is set
        - **Modifier:**
          - `factor = 0.5`
          - **The owner:**
            - Is not Militarist
      - **45:**
        - **The planet:**
          - **Carrier Event:**
            - Id: Observation.1405
        - **Modifier:**
          - `factor = 10`
          - Has Observation Outpost: **no**
    - **If the following is true:**
      - Has Observation Outpost: **no**
    - **Then do:**
      - Set global flag *"nuclear_war_pre_ftl_global"* (50 years)
- Set Situation Flag: Has Ongoing Observation Event Chain

## Flags set by this event

`nuclear_war_pre_ftl_global`, `observation_1400_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
