# Invasion Imminent

- **Type:** Event
- **ID:** `STH_borg_story.117`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.117](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Invasion Imminent (text key `STH_borg_story.117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Cube 100359 reports that it has completed its analysis of \[borg_target_invasion.owner_species.GetName\] defenses and has engaged invasion protocols. It is now proceeding on a direct course towards \[borg_planet_target.GetName\] and will breach the planet's innermost defense perimeter at \[borg_target_invasion_destination.solar_system.GetName\] in 25 to 75 solar cycles.

## Description variant 2 of 3

Our deep space sensor array has picked up an inbound subspace signal that could only belong to large vessel traveling at transwarp speed. There is only one species who could generate such a mode of transport... the Borg.

Our scientists predict that a single Assimilation Cube is on a direct course for \[borg_planet_target.GetName\], and should reach our last defense perimeter very soon. We should recall all available ships to our capital and prepare to repel the attack.

## Description variant 3 of 3

Our deep space sensor array has picked up a subspace signal inside \[borg_target_invasion.GetName\] space that could only belong to large vessel traveling at transwarp speed. There is only one species who could generate such a mode of transport... the Borg.

Our scientists predict that a single Assimilation Cube is on a direct course for the \[borg_target_invasion.GetName\] Capital, \[borg_planet_target.GetName\]. It will likely breach their defensive line very shortly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"the_borg_collective"* is set
- **Then do:**
  - Trigger event [STH_borg_story.53](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) after 25 days (random delay up to 50 days)

## Options (3)

1. Resistance is futile.
2. The line must be drawn here.
3. Unfortunate.

## Option 1 of 3: Resistance is futile.

Button text key: `STH_borg_story.117.a`

### Shows if

The option is only shown if:

- Country flag *"the_borg_collective"* is set

## Option 2 of 3: The line must be drawn here.

Button text key: `STH_borg_story.117.b`

### Shows if

The option is only shown if:

- Is the same as Target "borg target invasion"

## Option 3 of 3: Unfortunate.

Button text key: `STH_borg_story.117.c`

### Shows if

The option is only shown if:

- Is Neighbor Of: Event Target:Borg Target Invasion
- **Not:** Country flag *"the_borg_collective"* is set

## Triggered By (2)

Events that fire this event:

- [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`) - via option 1 "Return to primary operations."
- [Cube Confrontation](https://www.stnewhorizons.org/ai/events/STH_borg_story.121.md) (`STH_borg_story.121`) - via option 1 "What could they want with our people?"

## Triggers (1)

Events this event fires:

- [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
