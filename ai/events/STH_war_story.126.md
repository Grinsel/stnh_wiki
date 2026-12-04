# Cheron Reconsidered

- **Type:** Event
- **ID:** `STH_war_story.126`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.126](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.126)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Cheron Reconsidered (text key `STH_war_story.126.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_earth_war2` ([image](https://www.stnewhorizons.org/pictures/romulan_earth_war_2.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The reserve at Cheron arrived too late to recover the battle. What should have become an elegant snare instead bled away in confused reports and wreckage, leaving the Federation with a victory they will surely exploit. The trap was real, but so was Starfleet's resolve.

## Description variant 2 of 3

Our concentration at Cheron failed to deliver the decisive blow that had been promised. Federation pressure has broken up the staging groups, and what was meant to stiffen the Star Empire's position may instead strengthen Earth's hand at the negotiating table.

## Description variant 3 of 3

Cheron has become another lesson in the uncertainty of war. Whether through misjudgment, overconfidence, or simple Federation persistence, the result has denied us the decisive effect we sought. The Praetor's advisers now urge that the next phase of the conflict be shaped with greater caution.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Is player-controlled
- Is at war with Target "united federation of planets"

## Options (1)

1. Then the war must be won elsewhere.

## Option 1 of 1: Then the war must be won elsewhere.

Button text key: `STH_war_story.126.a`

## Triggered By (1)

Events that fire this event:

- [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) (`STH_war_story.56`) - via option 1 "Understood."

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md)
- depth 5: [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md)
- depth 6: [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) (`STH_war_story.56`)
- depth 7: [Cheron Reconsidered](https://www.stnewhorizons.org/ai/events/STH_war_story.126.md) (`STH_war_story.126`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
