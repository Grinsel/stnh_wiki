# The time for revenge

- **Type:** Event
- **ID:** `STH_cardassian_story.510`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.510](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.510)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** The time for revenge (text key `STH_cardassian_story.510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaDominion1` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion1.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

Our status as members of the Dominion has given us new found power and respect amongst our friends and foes and has allowed us to rebuild after our recent losses.

However our military veterans and war commanders are intensifying their calls for revenge against \[cardassian_enemy.GetName\] following their victory over our forces, The calls to make Cardassia a nation to be feared increase each day, maybe it is time to demand the promises our Dominion allies made us when we joined.

## Trigger Conditions

The event can only fire if:

- **Any Agreement:**
  - Agreement Preset: Dominion Member World

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_enemy"* is set
  - Remember this as target *"cardassian_enemy"*

## Options (2)

1. Demand revenge.
2. It is time to move on.

## Option 1 of 2: Demand revenge.

Button text key: `STH_cardassian_story.510.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_cardassian_story.511](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.511.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Request from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.511.md) (`STH_cardassian_story.511`)

## Option 2 of 2: It is time to move on.

Button text key: `STH_cardassian_story.510.b`

## Triggered By (2)

Events that fire this event:

- [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`) - via its own effects (not a specific option)
- [The Dominion cannot support us right now](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.514.md) (`STH_cardassian_story.514`) - via option 2 "Ask them again later."

## Triggers (1)

Events this event fires:

- [Request from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.511.md) (`STH_cardassian_story.511`) - from option 1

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
- depth 17: [The time for revenge](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.510.md) (`STH_cardassian_story.510`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
