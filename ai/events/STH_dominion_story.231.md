# Support from the Romulans

- **Type:** Event
- **ID:** `STH_dominion_story.231`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.231](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.231)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Support from the Romulans (text key `STH_dominion_story.231.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\] we bring you an offer from your friends in the Romulan Empire, we are aware of the potential threat from the Dominion that you have been dealing with and we offer you our support and despite the treaty banning your use of cloaking devices we would present you the tech to equip on your warships to confront the Dominion. In return we ask for reseach you may obtain and that one of our officers over sees the operations.

## Description variant 2 of 2

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\] we bring you an offer from your friends in the Romulan Empire, we are aware of the potential threat from the Dominion that you have been dealing with and we offer you our support and the use of our cloaking devices, to be equipped on your warships to confront the Dominion. In return we ask for research you may obtain and that one of our officers oversees the operations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"dominionTargetCountry"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"romulan_gamma_leader"* is set
    - Remember this as target *"romulan_gamma_leader"*

## Options (2)

1. A kind offer, we accept.
2. We do not need your help.

## Option 1 of 2: A kind offer, we accept.

Button text key: `STH_dominion_story.231.a`

### Effects

- **Give Technology:**
  - Tech: Loaned Romulan Cloaking Tech
  - Message: **yes**
- **Add Trust:**
  - `amount = 50`
  - Who: Event Target:Romulan Star Empire
- Apply opinion modifier *"opinion_large_boost"* towards Target "romulan star empire"
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Large Scaling Society Reward: **yes**
  - **Large Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Add Trust:**
    - `amount = 50`
    - Who: Event Target:DominionTargetCountry
  - Apply opinion modifier *"opinion_large_boost"* towards Target "dominionTargetCountry"
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"romulan_gamma_leader"* is set
    - Transfer ownership to: Target "dominionTargetCountry"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 2 of 2: We do not need your help.

Button text key: `STH_dominion_story.231.b`

## Triggered By (1)

Events that fire this event:

- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`) - via option 2 "Support the plan."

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
- depth 13: [Support from the Romulans](https://www.stnewhorizons.org/ai/events/STH_dominion_story.231.md) (`STH_dominion_story.231`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
