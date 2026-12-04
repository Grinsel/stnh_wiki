# STH_trill_mechanics.250

- **Type:** Event
- **ID:** `STH_trill_mechanics.250`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.250](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.250)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_trill_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Leader flag *"symbiont_host_joined"* is set
- **For any owned leader where:**
  - **The root scope -> The source:**
    - Leader flag *"joinedWith@Prev"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **The root scope -> The source:**
      - Leader flag *"joinedWith@Prev"* is set
    - **Not:** Leader flag *"recently_gained_host_skill"* is set
  - +350 Add Experience
  - **Set Timed Leader Flag:**
    - Flag: Recently Gained Host Skill
    - `days = 30`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_level_up`

## Flags set by this event

`recently_gained_host_skill`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
