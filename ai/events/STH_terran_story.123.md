# To Boldly Conquer

- **Type:** Event
- **ID:** `STH_terran_story.123`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.123](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** To Boldly Conquer (text key `STH_terran_story.123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_retaken` ([image](https://www.stnewhorizons.org/pictures/terran_nx_02_retaken.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The MACO strike group beams over to the Avenger, materialising in front of the intruders who were preparing to storm the bridge. A rapid volley of shots makes quick work of the traitors.

The MACOs continue to move together, methodically clearing the ship deck by deck. Soon enough there are no aliens left on board. Nobody was spared and nobody escaped.

The Imperial Intelligence agents arriving at the site a few hours later managed to identify several suspected rebel operatives among the alien traitors, which confirms that this mutiny was masterminded by the Coalition.

With the disaster averted, the Avenger receives new crew members to replace those who perished in the mutiny.

**Condition** (this text is used if):

- Country flag *"chose_MACO"* is set

## Description variant 2 of 2

ISS Enterprise's weapons are active and set to minimal power - her sistership needs only to be disabled, not destroyed. Several shots from plasma cannons with precise targeting by the tactical officer render impulse engines and weapons targeting arrays inoperable.

When the MACO strike group beams over to the Avenger they discover that disabling the vessel was the right decision, as the traitors have already taken over the bridge.

The MACOs make short work of the aliens, and then continue to move together, methodically clearing the ship deck by deck. Soon enough, there are no aliens left on board. Nobody was spared, and nobody escaped.

The Imperial Intelligence agents arriving at the site just a few hours later managed to identify several suspected rebel operatives among the alien traitors, which confirms that this mutiny was masterminded by the Coalition.

With the disaster averted, the Avenger receives new crew members to replace those who perished in the mutiny.

**Condition** (this text is used if):

- Country flag *"chose_disable"* is set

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

Button text key: `STH_terran_story.123.a`

## Triggered By (1)

Events that fire this event:

- [Mutiny!](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) (`STH_terran_story.116`) - via option 1 "Send in the MACO's.", option 2 "Disable the Avenger."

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
- depth 4: [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.123.md) (`STH_terran_story.123`) <- **this event**

## Flags set by this event

`builtNX2terran`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
