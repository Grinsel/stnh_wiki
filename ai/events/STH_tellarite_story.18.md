# STH_tellarite_story.18

- **Type:** Event
- **ID:** `STH_tellarite_story.18`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.18](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tellarite_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country flag *"andorianNationalists_colAndor"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - Remember this as target *"tellariteCountry"*
  - Remove country flag *"colAndorScrollsStolen"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this as target *"andorianCountry"*
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tellarian Technocracy
    - Modifier: Stolen colAndor Scrolls
- **Target "andorianNationalists colAndor":**
  - Destroy country: yes
- **Target "tellariteCountry":**
  - Trigger event [STH_tellarite_story.20](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.20.md) after 7 days
- **Target "andorianCountry":**
  - Trigger event [STH_tellarite_story.21](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.21.md) after 7 days
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - Has communications with The root scope -> The source
    - **None of these:**
      - Is the same as The root scope
      - Is the same as The root scope -> The source
      - Is the same as Target "tellariteCountry"
      - Is the same as Target "andorianCountry"
  - Trigger event [STH_tellarite_story.22](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.22.md) after 7 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (3)

Events this event fires:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.20.md) (`STH_tellarite_story.20`) - from the event's own effects (not a specific option)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.21.md) (`STH_tellarite_story.21`) - from the event's own effects (not a specific option)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.22.md) (`STH_tellarite_story.22`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_tellarite_story.18`](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.18.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tellarite_story.18`](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.18.md) <- **this event**
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.20.md) (`STH_tellarite_story.20`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.21.md) (`STH_tellarite_story.21`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.22.md) (`STH_tellarite_story.22`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
