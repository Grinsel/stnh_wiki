# Suspicious Activities within the Cardassian Union

- **Type:** Event
- **ID:** `STH_galactic_war.51`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.51](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Suspicious Activities within the Cardassian Union (text key `STH_galactic_war.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Qapla' my Chancellor, I bring you news of great importance to the safely of our glorious Empire. For many months now I have had my suspicions about those miserable petaQ governing that pathetic excuse for an empire, the Cardassians.

However now I have proof that they have been infiltrated by the Dominion's Changelings as part of prelude to an invasion of the Alpha and Beta Quadrants. For the safely of the Empire I emplore you to strike and wipe the changeling filth from this side of the wormhole.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Hero: **no**
    - Is Stnh Commander: **yes**
  - Set leader flag *"klingon_cardassian_leader_01"*
  - Remember this globally as target *"klingon_cardassian_leader_01"*
  - +500 Add Experience

## Options (3)

1. What evidence do you bring with you?
2. Demand the Cardassians surrender their leadership.
3. Dismiss the idea.

## Option 1 of 3: What evidence do you bring with you?

Button text key: `STH_galactic_war.51.a`

### Effects

- **Response text:** My officers have secured blood samples from their leaders and it confirms they are not who they claim to be.
- *Dialog only - no gameplay effects*

## Option 2 of 3: Demand the Cardassians surrender their leadership.

Button text key: `STH_galactic_war.51.c`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_galactic_war.52](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) after 3 days
  - Apply opinion modifier *"opinion_insult"* towards Target "klingon empire"
- **Add Trust:**
  - `amount = -100`
  - Who: Event Target:Cardassian Union

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) (`STH_galactic_war.52`)

## Option 3 of 3: Dismiss the idea.

Button text key: `STH_galactic_war.51.d`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Trigger event [STH_galactic_war.55](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) after 30 days (random delay up to 5 days)
    - **33:**
      - Trigger event [STH_galactic_war.56](https://www.stnewhorizons.org/ai/events/STH_galactic_war.56.md) after 30 days (random delay up to 5 days)
    - **33:**
      - Trigger event [STH_galactic_war.57](https://www.stnewhorizons.org/ai/events/STH_galactic_war.57.md) after 30 days (random delay up to 5 days)

### Triggers events

- [Fleet destroyed by renegade warrior](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) (`STH_galactic_war.55`)
- [Cowardly attack on \[klingon_bombed_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.56.md) (`STH_galactic_war.56`)
- [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_galactic_war.57.md) (`STH_galactic_war.57`)

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_war.50`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.50.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) (`STH_galactic_war.52`) - from option 2
- [Fleet destroyed by renegade warrior](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) (`STH_galactic_war.55`) - from option 3
- [Cowardly attack on \[klingon_bombed_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.56.md) (`STH_galactic_war.56`) - from option 3
- [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_galactic_war.57.md) (`STH_galactic_war.57`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 21.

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
- depth 18: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.500.md) (`STH_cardassian_story.500`)
- depth 19: [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md)
- depth 20: [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) (`STH_galactic_war.52`)
- depth 21: [Suspicious Activities within the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_galactic_war.51.md) (`STH_galactic_war.51`) <- **this event**

## Flags set by this event

`klingon_cardassian_leader_01`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
