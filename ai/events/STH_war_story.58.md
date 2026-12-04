# Message from Earth

- **Type:** Event
- **ID:** `STH_war_story.58`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.58](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.58)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_war_story.58.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"earth_rom_unity_attack_3_complete"* is set
- FROM exists
- **FROM:**
  - Country flag *"romulan_attack_country"* is set
- **FromFromFrom:**
  - Fleet flag *"romulan_attack_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "Romulan Fleet Defeated"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_war_story.50](https://www.stnewhorizons.org/ai/events/STH_war_story.50.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Attack Averted](https://www.stnewhorizons.org/ai/events/STH_war_story.50.md) (`STH_war_story.50`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Attack Averted](https://www.stnewhorizons.org/ai/events/STH_war_story.50.md) (`STH_war_story.50`)
- depth 4: [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.58.md) (`STH_war_story.58`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
