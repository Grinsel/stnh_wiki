# sth_borg_situation.26

- **Type:** Event
- **ID:** `sth_borg_situation.26`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.26](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.26)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is an Assimilator empire
- Current Situation Approach: Assimilate Targeted Planet populace.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **For any owned planet where:**
      - **The planet:**
        - Has Carrier Flag: Borg Assimilation Target Planet Situation
      - **Any Owned Pop Group:**
        - **None of these:**
          - Has trait **Assimilated**
          - Has trait **Partially Assimilated**
          - Has trait **Holographic Lifeform**
        - **None of the following:**
          - **The species:**
            - Species flag *"non_corporeal"* is set
        - **None of the following:**
          - **The species:**
            - Species flag *"fluidic_upkeep"* is set
  - **Then do:**
    - Trigger event [sth_borg_situation.27](https://www.stnewhorizons.org/ai/events/sth_borg_situation.27.md)
  - **If the following is true:**
    - **For any owned planet where:**
      - **The planet:**
        - Has Carrier Flag: Borg Assimilation Target Planet Situation
      - **Any Owned Pop Group:**
        - Has trait **Partially Assimilated**
  - **Then do:**
    - Trigger event [sth_borg_situation.29](https://www.stnewhorizons.org/ai/events/sth_borg_situation.29.md)
  - **If the following is true:**
    - **None of the following:**
      - **For any owned planet where:**
        - **The planet:**
          - Has Carrier Flag: Borg Assimilation Target Planet Situation
        - **Any one of:**
          - **Any Owned Pop Group:**
            - **None of these:**
              - Has trait **Assimilated**
              - Has trait **Partially Assimilated**
              - Has trait **Holographic Lifeform**
            - **None of the following:**
              - **The species:**
                - Species flag *"non_corporeal"* is set
            - **None of the following:**
              - **The species:**
                - Species flag *"fluidic_upkeep"* is set
          - **Any Owned Pop Group:**
            - Has trait **Partially Assimilated**
  - **Then do:**
    - **For every owned planet:**
      - **Where:**
        - **The planet:**
          - Has Carrier Flag: Borg Assimilation Target Planet Situation
      - **The planet:**
        - Remove planet flag *"borg_assimilation_target_planet_situation"*
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Assimilation Protocols
      - Set Situation Approach: Resistance is Futile
    - Trigger event [sth_borg_situation.28](https://www.stnewhorizons.org/ai/events/sth_borg_situation.28.md)

## Triggers (3)

Events this event fires:

- [`sth_borg_situation.27`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.27.md) - from the event's own effects (not a specific option)
- [Assmilation Drive Complete](https://www.stnewhorizons.org/ai/events/sth_borg_situation.28.md) (`sth_borg_situation.28`) - from the event's own effects (not a specific option)
- [`sth_borg_situation.29`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.29.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`sth_borg_situation.26`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.26.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.26`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.26.md) <- **this event**
- depth 1: [`sth_borg_situation.27`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.27.md)
- depth 1: [Assmilation Drive Complete](https://www.stnewhorizons.org/ai/events/sth_borg_situation.28.md) (`sth_borg_situation.28`)
- depth 1: [`sth_borg_situation.29`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.29.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
