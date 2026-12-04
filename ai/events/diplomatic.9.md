# diplomatic.9

- **Type:** Event
- **ID:** `diplomatic.9`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.9](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `diplomatic_events.txt`

## Trigger Conditions

The event can only fire if:

- *Never*
- **For any owned ship where:**
  - Ship class is **Science Ship**
  - **Not:** Ship flag *"hero_ship"* is set
  - The star system exists
  - **The star system:**
    - space_owner exists
    - **Space Owner:**
      - Has communications with The root scope
      - **None of these:**
        - Is Country: ROOT
        - Is at war with ROOT
        - Is a subject/vassal
      - **Any one of:**
        - Has **Materialist** ethic
        - Has **Fanatic Materialist** ethic
        - **All of:**
          - **ROOT:**
            - **Not:** Has active modifier **Alien Genome Research**
            - Has researched **Genome Mapping**
          - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
        - **All of:**
          - Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic
          - **ROOT:**
            - **None of these:**
              - Has **Spiritualist** ethic
              - Has **Fanatic Spiritualist** ethic

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Science Ship**
    - **Not:** Ship flag *"hero_ship"* is set
    - The star system exists
    - **The star system:**
      - space_owner exists
      - **Space Owner:**
        - Has communications with The root scope
        - **None of these:**
          - Is Country: ROOT
          - Is at war with ROOT
          - Is a subject/vassal
        - **Any one of:**
          - Has **Materialist** ethic
          - Has **Fanatic Materialist** ethic
          - **All of:**
            - **ROOT:**
              - **Not:** Has active modifier **Alien Genome Research**
              - Has researched **Genome Mapping**
            - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
          - **All of:**
            - Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic
            - **ROOT:**
              - **None of these:**
                - Has **Spiritualist** ethic
                - Has **Fanatic Spiritualist** ethic
  - Remember this as target *"encroaching_research_fleet"*
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remember this as target *"encroaching_research_leader"*
  - **The star system:**
    - **Space Owner:**
      - **Depending on:**
        - Trigger: Has Ethic
        - **Materialist:**
          - Trigger event [diplomatic.10](https://www.stnewhorizons.org/ai/events/diplomatic.10.md)
        - **Fanatic Materialist:**
          - Trigger event [diplomatic.10](https://www.stnewhorizons.org/ai/events/diplomatic.10.md)
        - **Xenophobe:**
          - Trigger event [diplomatic.12](https://www.stnewhorizons.org/ai/events/diplomatic.12.md)
        - **Fanatic Xenophobe:**
          - Trigger event [diplomatic.12](https://www.stnewhorizons.org/ai/events/diplomatic.12.md)
        - **Spiritualist:**
          - Trigger event [diplomatic.15](https://www.stnewhorizons.org/ai/events/diplomatic.15.md)
        - **Fanatic Spiritualist:**
          - Trigger event [diplomatic.15](https://www.stnewhorizons.org/ai/events/diplomatic.15.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (3)

Events this event fires:

- [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`) - from the event's own effects (not a specific option)
- [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`) - from the event's own effects (not a specific option)
- [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md) <- **this event**
- depth 1: [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`)
- depth 1: [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`)
- depth 1: [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)
- depth 2: [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`)
- depth 3: [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
