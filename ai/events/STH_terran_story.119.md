# The NX No More

- **Type:** Event
- **ID:** `STH_terran_story.119`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.119](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.119)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** The NX No More (text key `STH_terran_story.119.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_destroyed` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Following the tactical officer's advice, main engineering is depressurized. However moments after the emergency bulkheads slam shut the ship's computer detects a warp core breach in progress.

The ISS Columbia is destroyed by a massive anti-matter explosion, sending debris hurtling toward the ISS Avenger. Unable to polarise its hull in time, the resulting impacts severely damage the Avenger's saucer section, with most of decks and systems being obliterated.

It is unlikely this vessel will be combat operational anytime soon.

**Condition** (this text is used if):

- Country flag *"chose_vent"* is set

## Description variant 2 of 2

The MACO strike team bursts into main engineering and starts shooting. The first volley kills every intruder on second level engineering catwalk. One of the intruders on the first level reaches for something on his belt, and an explosion shakes the entire room.

Moments later the Columbia's warp core is breached, destroying the vessel in a burst of anti-matter annihilation.

Unfortunately, damage from this attack wasn't limited to just one ship. Unable to polarise its hull in time, the resulting impacts severely damage the Avenger's saucer section, with most of decks and systems being obliterated.

It is unlikely this vessel will be combat operational anytime soon.

**Condition** (this text is used if):

- Country flag *"chose_MACO"* is set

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

Button text key: `STH_terran_story.119.a`

## Triggered By (1)

Events that fire this event:

- [Intruders!](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) (`STH_terran_story.115`) - via option 1 "Send in the MACO's.", option 2 "Vent the compartment."

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md)
- depth 4: [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md) (`STH_terran_story.117`)
- depth 5: [Intruders!](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) (`STH_terran_story.115`)
- depth 6: [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.119.md) (`STH_terran_story.119`) <- **this event**

## Flags set by this event

`builtNX2terran`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
