# \[From.GetName\] joins the Dominion!

- **Type:** Event
- **ID:** `STH_cardassian_story.503`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.503](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** \[From.GetName\] joins the Dominion! (text key `STH_cardassian_story.503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaDominion2` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion2.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Having suffered a recent military defeat, and in constant fear of the \[FromFromFrom.GetName\], the \[From.GetName\] has shocked the quadrant and formally declared its membership of the Dominion.

**Condition** (this text is used if):

- Has communications with The source's source

## Description variant 2 of 2

Having suffered a recent military defeat, and in constant fear of the \[FromFromFrom.GetName\], the \[From.GetName\] has shocked our analysts and declared its membership of an alien alliance located in the Gamma Quadrant of which we have no knowledge.

**Condition** (this text is used if):

- **Not:** Has communications with The source's source

## Trigger Conditions

The event can only fire if:

- The source exists
- The source's source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
    - Is AI-controlled
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"dukat"* is set OR Leader flag *"madred"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 100`
        - Leader flag *"dukat"* is set
        - Global flag *"STH_canon_mode_on"* is set
    - Remember this as target *"new_cardassian_leader"*

## Options (2)

1. This is not in the \[Root.GetName\]'s interests!
2. What the \[From.GetSpeciesNamePlural\] do is their own concern.

## Option 1 of 2: This is not in the \[Root.GetName\]'s interests!

Button text key: `STH_cardassian_story.503.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Assign leader: Target "new cardassian leader"

## Option 2 of 2: What the \[From.GetSpeciesNamePlural\] do is their own concern.

Button text key: `STH_cardassian_story.503.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Assign leader: Target "new cardassian leader"

## Triggered By (1)

Events that fire this event:

- [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 17: [\[From.GetName\] joins the Dominion!](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.503.md) (`STH_cardassian_story.503`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
