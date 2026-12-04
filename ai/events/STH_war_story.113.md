# The Cheron Assessment

- **Type:** Event
- **ID:** `STH_war_story.113`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.113](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** The Cheron Assessment (text key `STH_war_story.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Cheron was won at a heavy cost, and the reports from the fleet leave no room for triumphalism. Even so, the Romulans have been bloodied, their offensive broken, and the Federation now holds a stronger hand should the war move from the battlefield to the negotiating table.

## Description variant 2 of 3

The fleet's success at Cheron has given the Federation more than a battlefield victory. Romulan plans have been disrupted, our own people have been steadied, and the Council now has real leverage should this war move toward negotiations.

## Description variant 3 of 3

The victory at \[planet_cheron.GetName\] has given the Federation a badly needed advantage. Romulan momentum has been checked, our members have seen that the Federation can stand and fight, and our diplomats will now speak from a position of greater confidence when the time comes to define the peace.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Country flag *"cheron_victory"* is set

## Options (1)

1. See that every ambassador understands what Cheron has bought us.

## Option 1 of 1: See that every ambassador understands what Cheron has bought us.

Button text key: `STH_war_story.113.a`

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
- depth 7: [The Cheron Assessment](https://www.stnewhorizons.org/ai/events/STH_war_story.113.md) (`STH_war_story.113`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
