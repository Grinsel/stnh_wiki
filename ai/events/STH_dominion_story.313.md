# A Time to Stand

- **Type:** Event
- **ID:** `STH_dominion_story.313`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.313](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.313)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** A Time to Stand (text key `STH_dominion_story.313.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Hello, \[Root.GetRulerTitle\] \[Root.GetRulerName\].

We reach out to you whilst in the depths of a battle for the future of the Alpha Quadrant against the combined forces of the Cardassian Union and the Dominion. We urgently request any assistance you can provide and remind everyone that the Dominion will not stop until they control the whole quadrant.

This is our time to stand united.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_war_help"* is set
  - Remember this globally as target *"dominion_war_help"*

## Options (3)

1. Join the war against the Dominion.
2. This is not our conflict.
3. Join the war on the Dominion's side.

## Option 1 of 3: Join the war against the Dominion.

Button text key: `STH_dominion_story.313.a`

### Effects

- **Response text:** Together we will be victorious.
- Join War: Event Target:Dominion War Help
- Remember this as target *"dominion_war_joiner_ally"*
- **Target "dominion war help":**
  - Trigger event [STH_dominion_story.315](https://www.stnewhorizons.org/ai/events/STH_dominion_story.315.md) after 3 days (random delay up to 1 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - Has communications with Target "dominion war help"
  - **Opinion:**
    - Who: Event Target:Dominion War Help
    - Value: more than 25
- **More likely (x100)** if Country flag *"romulan_star_empire"* is set AND Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [New particpants in the Dominion War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.315.md) (`STH_dominion_story.315`)

## Option 2 of 3: This is not our conflict.

Button text key: `STH_dominion_story.313.b`

### Effects

- **Response text:** The battle will come to you soon enough.
- Remember this as target *"dominion_war_joiner_neutral"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 3: Join the war on the Dominion's side.

Button text key: `STH_dominion_story.313.c`

### Effects

- **Response text:** What have you done?
- Join War: Event Target:The Dominion
- Remember this as target *"dominion_war_joiner_hostile"*
- **Target "dominion war help":**
  - Trigger event [STH_dominion_story.317](https://www.stnewhorizons.org/ai/events/STH_dominion_story.317.md)
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.317](https://www.stnewhorizons.org/ai/events/STH_dominion_story.317.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - Has communications with Target "the dominion"
  - **Opinion:**
    - Who: Event Target:The Dominion
    - Value: more than 100
- **More likely (x2)** if Country flag *"sona_command"* is set
- **More likely (x100)** if Country flag *"breen_confederacy"* is set

### Triggers events

- [Betrayed!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.317.md) (`STH_dominion_story.317`)

## Triggered By (1)

Events that fire this event:

- [Rocks and Shoals](https://www.stnewhorizons.org/ai/events/STH_dominion_story.312.md) (`STH_dominion_story.312`) - via option 1 "Invite \[alpha_beta_empire_1.GetName\].", option 2 "Invite \[alpha_beta_empire_2.GetName\].", option 3 "Invite \[alpha_beta_empire_3.GetName\].", option 4 "Invite \[alpha_beta_empire_1.GetName\] and \[alpha_beta_empire_2.GetName\].", option 5 "Invite \[alpha_beta_empire_1.GetName\] and \[alpha_beta_empire_3.GetName\].", option 6 "Invite \[alpha_beta_empire_2.GetName\] and \[alpha_empire_3.GetName\]."

## Triggers (2)

Events this event fires:

- [New particpants in the Dominion War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.315.md) (`STH_dominion_story.315`) - from option 1
- [Betrayed!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.317.md) (`STH_dominion_story.317`) - from option 3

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
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- depth 11: [Favour the bold](https://www.stnewhorizons.org/ai/events/STH_dominion_story.310.md) (`STH_dominion_story.310`)
- depth 12: [Rocks and Shoals](https://www.stnewhorizons.org/ai/events/STH_dominion_story.312.md) (`STH_dominion_story.312`)
- depth 13: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) (`STH_dominion_story.313`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
