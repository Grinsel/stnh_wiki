# Contact from The Dominion

- **Type:** Event
- **ID:** `STH_dominion_story.225`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.225](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.225)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Contact from The Dominion (text key `STH_dominion_story.225.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaDominion1` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

\[Root.GetTitle\]\[Root.GetRulerName\] we have been approached by a Vorta from the Dominion on the far side of the Bajoran wormhole, they are offering an opportunity to build further relationships with the Cardassian Union. They appreciate our strength and power and believe we would be worthy allies and invite a further bond which could make both states stronger.

## Options (2)

1. Invite further discussion.
2. We do not need them.

## Option 1 of 2: Invite further discussion.

Button text key: `STH_dominion_story.225.a`

### Effects

- Gain Influence +100, Food +50, Luxuries +20
- Apply opinion modifier *"opinion_medium_boost"* towards Target "the dominion"
- **Add Trust:**
  - `amount = 50`
  - Who: Event Target:The Dominion
- Trigger event [STH_cardassian_story.502](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) after 30 days (random delay up to 10 days)
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.226](https://www.stnewhorizons.org/ai/events/STH_dominion_story.226.md) after 4 days
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "cardassian union"
  - **Add Trust:**
    - `amount = 50`
    - Who: Event Target:Cardassian Union

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x100)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`)
- [Acceptance from the Cardassians](https://www.stnewhorizons.org/ai/events/STH_dominion_story.226.md) (`STH_dominion_story.226`)

## Option 2 of 2: We do not need them.

Button text key: `STH_dominion_story.225.b`

### Effects

- **Target "the dominion":**
  - Trigger event [STH_dominion_story.227](https://www.stnewhorizons.org/ai/events/STH_dominion_story.227.md) after 4 days

### Triggers events

- [Rejection from the Cardassians](https://www.stnewhorizons.org/ai/events/STH_dominion_story.227.md) (`STH_dominion_story.227`)

## Triggered By (1)

Events that fire this event:

- [Contact from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_dominion_story.224.md) (`STH_dominion_story.224`) - via option 1 "This will not be tolerated."

## Triggers (3)

Events this event fires:

- [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`) - from option 1
- [Acceptance from the Cardassians](https://www.stnewhorizons.org/ai/events/STH_dominion_story.226.md) (`STH_dominion_story.226`) - from option 1
- [Rejection from the Cardassians](https://www.stnewhorizons.org/ai/events/STH_dominion_story.227.md) (`STH_dominion_story.227`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 15: [Contact from The Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.225.md) (`STH_dominion_story.225`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
