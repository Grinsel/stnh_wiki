# observation.13011

- **Type:** Event
- **ID:** `observation.13011`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.13011](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.13011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `observation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl country":**
  - +10 Add Awareness
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Xenophobe:**
      - Shift Ethic: Xenophobe
      - **Every Owned Pop Group:**
        - **Where:**
          - Has Any Ethic: **yes**
          - **Not:** Has **Xenophobe** ethic
        - **Pop Group Transfer Ethic:**
          - $CURRENT$: This
          - ETHOS: Xenophobe
          - +0.5 PERCENTAGE
    - **Xenophile:**
      - Shift Ethic: Xenophile
      - **Every Owned Pop Group:**
        - **Where:**
          - Has Any Ethic: **yes**
          - **Not:** Has **Xenophile** ethic
        - **Pop Group Transfer Ethic:**
          - $CURRENT$: This
          - ETHOS: Xenophile
          - +0.5 PERCENTAGE
    - **Spiritualist:**
      - Shift Ethic: Spiritualist
      - **Every Owned Pop Group:**
        - **Where:**
          - Has Any Ethic: **yes**
          - **Not:** Has **Spiritualist** ethic
        - **Pop Group Transfer Ethic:**
          - $CURRENT$: This
          - ETHOS: Spiritualist
          - +0.5 PERCENTAGE
    - **Materialist:**
      - Shift Ethic: Materialist
      - **Every Owned Pop Group:**
        - **Where:**
          - Has Any Ethic: **yes**
          - **Not:** Has **Materialist** ethic
        - **Pop Group Transfer Ethic:**
          - $CURRENT$: This
          - ETHOS: Materialist
          - +0.5 PERCENTAGE

## Triggered By (1)

Events that fire this event:

- [\[pre_ftl_planet.GetName\]: Ethic Changes](https://www.stnewhorizons.org/ai/events/observation.1301.md) (`observation.1301`) - via option 1 "Interesting."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`observation.1300`](https://www.stnewhorizons.org/ai/events/observation.1300.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1300`](https://www.stnewhorizons.org/ai/events/observation.1300.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Ethic Changes](https://www.stnewhorizons.org/ai/events/observation.1301.md) (`observation.1301`)
- depth 2: [`observation.13011`](https://www.stnewhorizons.org/ai/events/observation.13011.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
