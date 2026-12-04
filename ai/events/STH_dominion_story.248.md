# The Search

- **Type:** Event
- **ID:** `STH_dominion_story.248`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.248](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.248)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Search (text key `STH_dominion_story.248.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_fed_jemhadar_destroyed` ([image](https://www.stnewhorizons.org/pictures/fed_jemhadar_destroyed.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The science team engages their warp engines and escapes the ongoing battle, it is clear the tide of the battle is not going our way as the Jem'Hadar forces continue to attack the fleet.

The Captain orders a full retreat and as the fleet turns to escape, one ship appears to be suffering from damage to their port nacelle, sensing this weakness a Jem'Hadar fighter quickly engages in a suicide run and collides with the ship destroying both vessels in a bright blaze of light.

## Trigger Conditions

The event can only fire if:

- Global flag *"jemhadar_ambush_ongoing"* is set
- Country flag *"dominionTrapCountry"* is set
- **FromFromFrom:**
  - **The fleet:**
    - Fleet flag *"dominion_attack_country_fleet"* is set
- **FromFrom:**
  - **The fleet:**
    - Fleet flag *"dominionTrapRescueFleet"* is set
- **From:**
  - Country flag *"dominion_attack_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_attack_country"* is set
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
    - Global flag *"sth_dominion_cardassian_outreach_ready"* is set
  - Trigger event [STH_dominion_story.224](https://www.stnewhorizons.org/ai/events/STH_dominion_story.224.md) after 45 days (random delay up to 10 days)

## Options (1)

1. A cowardly act.

## Option 1 of 1: A cowardly act.

Button text key: `STH_dominion_story.248.a`

### Effects

- Remove global flag *"jemhadar_ambush_ongoing"*
- **FromFrom:**
  - **The fleet:**
    - **Pick a random owned ship:**
      - **Where:**
        - Is Hero Ship: **no**
      - Destroy Ship: THIS
- Apply opinion modifier *"opinion_outraged"* towards Target "the dominion"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_dominion_story.230](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) after 30 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_story.249](https://www.stnewhorizons.org/ai/events/STH_dominion_story.249.md) after 2 days

### Triggers events

- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- [Ambush](https://www.stnewhorizons.org/ai/events/STH_dominion_story.249.md) (`STH_dominion_story.249`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_disengaged_victim`

## Triggers (3)

Events this event fires:

- [Contact from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_dominion_story.224.md) (`STH_dominion_story.224`) - from the event's own effects (not a specific option)
- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`) - from option 1
- [Ambush](https://www.stnewhorizons.org/ai/events/STH_dominion_story.249.md) (`STH_dominion_story.249`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 13: [The Search](https://www.stnewhorizons.org/ai/events/STH_dominion_story.248.md) (`STH_dominion_story.248`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
