# To Boldly Conquer

- **Type:** Event
- **ID:** `STH_terran_story.117`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.117](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** To Boldly Conquer (text key `STH_terran_story.117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_retaken` ([image](https://www.stnewhorizons.org/pictures/terran_nx_02_retaken.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The MACO strike team hastily approaches main engineering. While atmospheric venting in the engineering compartment is in progress, the MACOs sweep around the surrounding sections. Despite internal sensors showing no signs of the intruders, they locate and eliminate several of them who managed to escape before emergency bulkheads slammed shut.

It is soon apparent that someone was able to install a virus within the internal sensors during the ship's construction, and that it prevented the computer from acknowledging a very specific set of lifesigns. Main engineering's sensor grid was entirely replaced at the last moment because of component malfunctions, preventing the virus from covering that area.

As engineering repressurises, the MACOs enter it to find the bodies of the remaining intruders as well as a number of crew members. The explosive devices attached to the warp core are inactive.

With the disaster averted, Columbia receives new crew members to replace those who perished in the attack.

**Condition** (this text is used if):

- Country flag *"chose_vent"* is set

## Description variant 2 of 2

The MACO strike team bursts into main engineering and starts shooting. The first volley kills every intruder on second level engineering catwalk. One of the intruders on the first level reaches for something on his belt but is swiftly gunned down.

It takes less than half a minute for the MACOs to eliminate all the attackers.

After a thorough investigation, the Columbia's engineers find an explanation for why the incursion wasn't detected earlier. Someone was able to install a virus within the internal sensors during the ship's construction, and that prevented the computer from acknowledging a very specific set of lifesigns. Main engineering's sensor grid was entirely replaced at the last moment because of component malfunctions, preventing the virus from covering that area.

With the disaster averted, the Columbia receives new crew members to replace those who perished in the attack.

**Condition** (this text is used if):

- Country flag *"chose_MACO"* is set

## Trigger Conditions

The event can only fire if:

- Country flag *"builtNXterran"* is set
- Country flag *"terran_empire"* is set
- **Not:** Country flag *"terran_nx_destroyed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - Set country flag *"builtNX2terran"*
  - Trigger event [STH_terran_story.130](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md)

## Options (1)

1. Long live the \[Root.GetName\]!

## Option 1 of 1: Long live the \[Root.GetName\]!

Button text key: `STH_terran_story.117.a`

## Triggered By (1)

Events that fire this event:

- [Intruders!](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) (`STH_terran_story.115`) - via option 1 "Send in the MACO's.", option 2 "Vent the compartment."

## Triggers (1)

Events this event fires:

- [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md)
- depth 4: [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md) (`STH_terran_story.117`) <- **this event**

## Flags set by this event

`builtNX2terran`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
