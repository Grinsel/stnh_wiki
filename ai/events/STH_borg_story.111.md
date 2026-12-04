# Borg Invasion defeated

- **Type:** Event
- **ID:** `STH_borg_story.111`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.111](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg Invasion defeated (text key `STH_borg_story.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fc_good` ([image](https://www.stnewhorizons.org/pictures/first_contact_peace.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

On returning to the present, a check on the computer indicated that the timeline has remained mostly intact, with only a few minor changes. Only the crew knew what happened in the past and all events beyond the destruction of the Borg Assimilation Cube were unknown to Starfleet Command. The clean up and recovery from the Borg attack will take some time, but the significance of April 5th 2063 will forever mean something special to one ship and her crew.

## Options (1)

1. First Contact Complete.

## Option 1 of 1: First Contact Complete.

Button text key: `STH_borg_story.111.a`

### Effects

- Set country flag *"first_contact_complete"*
- End event chain: *"borg_invasion_chain"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_first_contact_fleet"* is set
  - Set Event Locked: **no**
- **Add Static War Exhaustion:**
  - Attacker: THIS
  - Location: Root.Capital Scope
  - +0.6 Value For Planet Destruction

### Flags set

`first_contact_complete`

## Triggered By (2)

Events that fire this event:

- [First Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.105.md) (`STH_borg_story.105`) - via option 1 "Time to return to the future."
- [A new first contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.109.md) (`STH_borg_story.109`) - via option 1 "Time to return to the future."

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [First Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.105.md) (`STH_borg_story.105`)
- depth 6: [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) (`STH_borg_story.111`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `borg_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_borgTMPEra`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (5):** [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`), [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`), [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.65.md) (`STH_borg_story.65`), [Assimilation of \[borg_planet_target.GetName\] Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) (`STH_borg_story.69`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) (`STH_borg_story.110`)

## Flags set by this event

`first_contact_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
