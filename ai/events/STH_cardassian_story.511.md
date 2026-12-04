# Request from the Cardassian Union

- **Type:** Event
- **ID:** `STH_cardassian_story.511`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.511](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.511)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** Request from the Cardassian Union (text key `STH_cardassian_story.511.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaDominion1` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion1.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

Wise Founder, we humbly beg your forgiveness.

One of our member worlds, the Cardassian Union, has reached out to us via formal channels to request our support in taking revenge against \[cardassian_enemy.GetName\]. The empire recently bested the Cardassians in a war and now they wish to claim their revenge and for us to honour our promises to make them feared once again.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set
- **Not:** Global flag *"the_dominion_war_arc"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country flag *"cardassian_enemy"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_enemy"* is set
      - **Not:** Country flag *"the_dominion"* is set
    - Remember this globally as target *"cardassian_enemy"*
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"dominionTarget"* is set
    - Remember this globally as target *"cardassian_enemy"*
    - Set country flag *"cardassian_enemy"*

## Options (3)

1. We will support Cardassia
2. No, we decide our own battles.
3. Our own wars come first.

## Option 1 of 3: We will support Cardassia

Button text key: `STH_cardassian_story.511.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_cardassian_story.512](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.512.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Less likely (x0.1)** if Is at war
- **More likely (x5)** if
  - Used Naval Capacity Integer: at least 75
- **More likely (x10)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [The Dominion will support us](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.512.md) (`STH_cardassian_story.512`)

## Option 2 of 3: No, we decide our own battles.

Button text key: `STH_cardassian_story.511.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_cardassian_story.513](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.513.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- Factor 1 if Is at war
- **More likely (x5)** if
  - Used Naval Capacity Integer: at most 45

### Triggers events

- [The Dominion will not support us](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.513.md) (`STH_cardassian_story.513`)

## Option 3 of 3: Our own wars come first.

Button text key: `STH_cardassian_story.511.c`

### Shows if

The option is only shown if:

- Is at war

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_cardassian_story.514](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.514.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [The Dominion cannot support us right now](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.514.md) (`STH_cardassian_story.514`)

## Triggered By (1)

Events that fire this event:

- [The time for revenge](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.510.md) (`STH_cardassian_story.510`) - via option 1 "Demand revenge."

## Triggers (3)

Events this event fires:

- [The Dominion will support us](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.512.md) (`STH_cardassian_story.512`) - from option 1
- [The Dominion will not support us](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.513.md) (`STH_cardassian_story.513`) - from option 2
- [The Dominion cannot support us right now](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.514.md) (`STH_cardassian_story.514`) - from option 3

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
- depth 17: [The time for revenge](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.510.md) (`STH_cardassian_story.510`)
- depth 18: [Request from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.511.md) (`STH_cardassian_story.511`) <- **this event**

## Flags set by this event

`cardassian_enemy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
