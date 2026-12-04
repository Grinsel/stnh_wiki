# Report from \[FromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_borg_story.120`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.120](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Report from \[FromFrom.GetName\] (text key `STH_borg_story.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Cube 100359 reports that it has neutralized a number of \[From.GetName\] vessels that attempted to impede its progress towards \[borg_planet_target.GetName\]. It is now resuming its previous course and speed.

## Description variant 2 of 3

Our forces confronting the inbound Borg Cube at \[FromFrom.GetName\] have been completely routed, and the Borg vessel is now resuming its course towards our homeworld. We must regroup all our remaining forces and rebuild our defensive line immediately or all will be lost.

## Description variant 3 of 3

The forces we sent to aid the \[borg_target_invasion.GetName\] at \[FromFrom.GetName\] have been completely routed, and the Borg vessel is now resuming its previous course. If it is not stopped soon, \[borg_planet_target.GetName\] will certainly be destroyed.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"wolf359_disaster_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"wolf359_disaster_cooldown"* (30 days)

## Options (3)

1. They are unable to withstand us.
2. We need more ships!
3. This is a disaster!

## Option 1 of 3: They are unable to withstand us.

Button text key: `STH_borg_story.120.a`

### Shows if

The option is only shown if:

- Country flag *"the_borg_collective"* is set

## Option 2 of 3: We need more ships!

Button text key: `STH_borg_story.120.b`

### Shows if

The option is only shown if:

- Is the same as Target "borg target invasion"

## Option 3 of 3: This is a disaster!

Button text key: `STH_borg_story.120.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Is the same as Target "borg target invasion"

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.119`](https://www.stnewhorizons.org/ai/events/STH_borg_story.119.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`)
- depth 8: [`STH_borg_story.115`](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md)
- depth 9: [`STH_borg_story.119`](https://www.stnewhorizons.org/ai/events/STH_borg_story.119.md)
- depth 10: [Report from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.120.md) (`STH_borg_story.120`) <- **this event**

## Flags set by this event

`wolf359_disaster_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
