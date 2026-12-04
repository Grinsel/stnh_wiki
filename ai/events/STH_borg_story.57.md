# Borg Cube on Direct Course for \[Root.capital_scope.GetName\]

- **Type:** Event
- **ID:** `STH_borg_story.57`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.57](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.57)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg Cube on Direct Course for \[Root.capital_scope.GetName\] (text key `STH_borg_story.57.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle` ([image](https://www.stnewhorizons.org/pictures/borgBattle.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The moment we have dreaded has finally arrived. The Borg, our most lethal enemy, have begun an invasion of the \[Root.GetName\], and this time there may be no stopping them. All available fleets should immediately deploy to intercept the attacking vessel. There will be no negotiating with this enemy. We must stop them at all costs and defend our homeworld, otherwise countless lives will be lost, or worse... assimilated.

## Options (1)

1. Engage the Borg.

## Option 1 of 1: Engage the Borg.

Button text key: `STH_borg_story.57.a`

### Effects

- Establish Communications No Message: Event Target:Borg Target Invasion
- **Target "borg target invasion":**
  - Establish Communications No Message: Event Target:BorgCollective
- **Target "borgCollective":**
  - Establish Communications No Message: Event Target:Borg Target Invasion
- **For every country:**
  - **Where:**
    - Is Neighbor Of: Event Target:Borg Target Invasion
    - **Not:** Country flag *"the_borg_collective"* is set
  - Trigger event [STH_borg_story.58](https://www.stnewhorizons.org/ai/events/STH_borg_story.58.md)

### Triggers events

- [Borg Attacking \[borg_planet_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.58.md) (`STH_borg_story.58`)

## Triggered By (1)

Events that fire this event:

- [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Borg Attacking \[borg_planet_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.58.md) (`STH_borg_story.58`) - from option 1

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`)
- depth 8: [Borg Cube on Direct Course for \[Root.capital_scope.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.57.md) (`STH_borg_story.57`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
