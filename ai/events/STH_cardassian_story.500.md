# \[Root.Capital.GetName\] Will Rise Again

- **Type:** Event
- **ID:** `STH_cardassian_story.500`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.500](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** \[Root.Capital.GetName\] Will Rise Again (text key `STH_cardassian_story.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaDominion1` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion1.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

The \[Root.GetName\]'s recent defeat has left it vulnerable. Rivals like the \[threateningCountry.GetName\] pose an existential threat to the \[Root.GetSpeciesAdj\] way of life.

All agree that the \[Root.GetName\] cannot be allowed to remain a second rate power in the quadrant, but few can find common ground on how to proceed.

Among the endless debates a lone voice strikes a chord with \[Root.GetRulerTitle\] \[Root.GetRulerName\]; an junior \[Root.GetCaptainTitle\] points to the \[the_dominion.GetName\] and the opportunities that membership of that union may provide.

## Trigger Conditions

The event can only fire if:

- Target "the dominion" exists
- Is independent
- **Not:** Global flag *"dominion_war_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Neighbor Country:**
  - **Where:**
    - **Any one of:**
      - Relative power: \[{"who":"root"},{"category":"all"},{"value":{"\>":"equivalent"}}\]
      - Relative power: \[{"who":"root"},{"category":"all"},{"value":{"\>":"superior"}}\]
    - **Not:** Is the same as Target "the dominion"
  - Remember this as target *"threateningCountry"*

## Options (2)

1. Pursue \[the_dominion.GetName\] membership.
2. \[Root.Capital.GetName\] must stand strong.

## Option 1 of 2: Pursue \[the_dominion.GetName\] membership.

Button text key: `STH_cardassian_story.500.a`

### Effects

- Set country flag *"cardassian_union_dom_cooldown"* (3600 days)
- ***Behind the scenes:***
  - **Target "the dominion":**
    - Trigger event [STH_cardassian_story.501](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.501.md) after 30 days (random delay up to 7 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x1000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [\[From.GetName\] Interests](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.501.md) (`STH_cardassian_story.501`)

### Flags set

`cardassian_union_dom_cooldown`

## Option 2 of 2: \[Root.Capital.GetName\] must stand strong.

Button text key: `STH_cardassian_story.500.b`

### Effects

- Set country flag *"cardassian_union_dom_cooldown"* (3600 days)

### Flags set

`cardassian_union_dom_cooldown`

## Triggered By (2)

Events that fire this event:

- [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md) - via its own effects (not a specific option)
- [`STH_cardassian_story.499`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.499.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Interests](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.501.md) (`STH_cardassian_story.501`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 18.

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
- depth 17: [\[From.GetName\] Interests](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.501.md) (`STH_cardassian_story.501`)
- depth 18: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.500.md) (`STH_cardassian_story.500`) <- **this event**

## Flags set by this event

`cardassian_union_dom_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
