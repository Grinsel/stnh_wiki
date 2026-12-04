# The Dominion will not support us

- **Type:** Event
- **ID:** `STH_cardassian_story.513`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.513](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.513)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** The Dominion will not support us (text key `STH_cardassian_story.513.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaDominion1` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion1.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

\[Root.GetLeaderName\] our cowardly Dominion partners have refused our request to crush \[cardassian_dom_enemy.GetName\] leaving us to deal with our enemies on our own.

Many are now questioning what \[Root.capital_scope.GetName\] gains from our alliance from these strangers from the Gamma Quadrant.

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- **Any Agreement:**
  - Agreement Preset: Dominion Member World

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_enemy"* is set
  - Remember this as target *"cardassian_dom_enemy"*
  - Remove country flag *"cardassian_enemy"*

## Options (3)

1. This is frustrating.
2. The Dominion will know our fury.
3. Accept the decision.

## Option 1 of 3: This is frustrating.

Button text key: `STH_cardassian_story.513.a`

### Effects

- Medium Fixed Unity Reward: **yes**
- Apply opinion modifier *"opinion_insult"* towards Target "the dominion"

## Option 2 of 3: The Dominion will know our fury.

Button text key: `STH_cardassian_story.513.b`

### Effects

- Large Fixed Unity Reward: **yes**
- Apply opinion modifier *"opinion_cardassians_disdain"* towards Target "the dominion"

## Option 3 of 3: Accept the decision.

Button text key: `STH_cardassian_story.513.c`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "cardassian union"

## Triggered By (1)

Events that fire this event:

- [Request from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.511.md) (`STH_cardassian_story.511`) - via option 2 "No, we decide our own battles."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 19.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- depth 13: [Jem'Hadar Ambushed Defeated](https://www.stnewhorizons.org/ai/events/STH_dominion_story.244.md) (`STH_dominion_story.244`)
- depth 14: [Contact from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_dominion_story.224.md) (`STH_dominion_story.224`)
- depth 15: [Contact from The Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.225.md) (`STH_dominion_story.225`)
- depth 16: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`)
- depth 17: [The time for revenge](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.510.md) (`STH_cardassian_story.510`)
- depth 18: [Request from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.511.md) (`STH_cardassian_story.511`)
- depth 19: [The Dominion will not support us](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.513.md) (`STH_cardassian_story.513`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
