# STH_bajoran_story.17

- **Type:** Event
- **ID:** `STH_bajoran_story.17`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.17](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Leader flag *"orb_of_prophecy_custodian"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create Saved Leader:**
  - Key: TempLeaderOrbCustodian
  - Name:
  - Creator: Root
  - Species: Root.Species
  - Class: Official
  - **Effect:**
    - Remember this as target *"tempLeaderOrbCustodian"*
    - Rename to **"FROM"**
    - **If the following is true:**
      - **FROM:**
        - Gender: Male
    - **Then do:**
      - Set Gender: Male
    - **Otherwise, if:**
      - **FROM:**
        - Gender: Male
    - **Then do:**
      - Set Gender: Female
    - Change Leader Portrait: FROM
- **Pick a random country:**
  - **Where:**
    - **Any one of:**
      - Has valid civic: **Words of the Prophets**
      - **All of:**
        - **None of the following:**
          - **For any country where:**
            - Has valid civic: **Words of the Prophets**
        - Species class is **Humanoid**
  - Trigger event [STH_bajoran_story.18](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.18.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (1)

Events this event fires:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.18.md) (`STH_bajoran_story.18`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_bajoran_story.17`](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.17.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_bajoran_story.17`](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.17.md) <- **this event**
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.18.md) (`STH_bajoran_story.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
