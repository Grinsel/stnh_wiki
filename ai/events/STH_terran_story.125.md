# The NX No More

- **Type:** Event
- **ID:** `STH_terran_story.125`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.125](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.125)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** The NX No More (text key `STH_terran_story.125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_destroyed` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The MACO strike group beams over to the Avenger, losing contact with the Enterprise as communications are jammed almost instantly. A few minutes later, the Avenger polarises hull plating and powers up main weapons, targeting the other ships in the fleet.

In the commencing exchange of fire the Avenger is quickly outflanked by the other two ships. However, before perishing along with the vessel, the Avenger manages to get a lucky shot on the Columbia's warp reactor, destroying the battlecruiser.

It might never be known what went wrong and why the crew were so quickly overrun, but one thing is certain. The rebels are responsible for this.

**Condition** (this text is used if):

- Country flag *"chose_MACO"* is set

## Description variant 2 of 2

Enterprise's weapons are active and set to minimal power - her sistership needs only to be disabled, not destroyed. However, just before the first plasma barrage is released, the Avenger polarises hull plating, and the attack is rendered ineffective.

The Avenger activates her own weapons and starts to return fire. In the commencing battle the Avenger is quickly outflanked by the other two ships. However, before perishing along with the vessel, the Avenger manages to get a lucky shot on the Columbia's warp reactor, destroying the battlecruiser.

It might never be known what went wrong and why the crew were so quickly overrun, but one thing is certain. The rebels are responsible for this.

**Condition** (this text is used if):

- Country flag *"chose_disable"* is set

## Trigger Conditions

The event can only fire if:

- Country flag *"builtNXterran"* is set
- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - Set country flag *"builtNX2terran"*

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_terran_story.125.a`

### Effects

- Trigger event [STH_MirrorUniverse_event.5](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) after 365 days (random delay up to 365 days)

### Triggers events

- [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)

## Triggered By (1)

Events that fire this event:

- [Mutiny!](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) (`STH_terran_story.116`) - via option 1 "Send in the MACO's.", option 2 "Disable the Avenger."

## Triggers (1)

Events this event fires:

- [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`) - from option 1

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md) (`STH_terran_story.125`) <- **this event**

## Flags set by this event

`builtNX2terran`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
