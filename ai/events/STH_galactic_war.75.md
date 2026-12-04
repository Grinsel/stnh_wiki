# Changeling in our ranks?

- **Type:** Event
- **ID:** `STH_galactic_war.75`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.75](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.75)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Changeling in our ranks? (text key `STH_galactic_war.75.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_changling_discovered` ([image](https://www.stnewhorizons.org/pictures/klingon_changling.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

We have been presented compelling evidence that one of our very own Generals, \[klingon_cardassian_leader_01.GetName\] is in fact a Changeling spy! Despite our war with Cardassia having been concluded it appears the Dominion may not yet be done with meddling in our affairs if we are to believe \[klingon_cardassian_failed_exposer.GetName\].

What action should we take?

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - **Not:** Target "klingon cardassian leader 01" exists
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Is Hero: **no**
        - Is Stnh Commander: **yes**
      - Set leader flag *"klingon_cardassian_leader_01"*
      - Remember this globally as target *"klingon_cardassian_leader_01"*

## Options (2)

1. Kill the traitor.
2. These are just lies.

## Option 1 of 2: Kill the traitor.

Button text key: `STH_galactic_war.75.a`

### Effects

- Massive Fixed Unity Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"klingon_cardassian_leader_01"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- Apply opinion modifier *"opinion_changeling_infiltration"* towards Target "the dominion"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 2 of 2: These are just lies.

Button text key: `STH_galactic_war.75.b`

### Effects

- Massive Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Trigger event [STH_galactic_war.55](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) after 30 days (random delay up to 5 days)
    - **33:**
      - Trigger event [STH_galactic_war.56](https://www.stnewhorizons.org/ai/events/STH_galactic_war.56.md) after 30 days (random delay up to 5 days)
    - **33:**
      - Trigger event [STH_galactic_war.57](https://www.stnewhorizons.org/ai/events/STH_galactic_war.57.md) after 30 days (random delay up to 5 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.5`

### Triggers events

- [Fleet destroyed by renegade warrior](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) (`STH_galactic_war.55`)
- [Cowardly attack on \[klingon_bombed_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.56.md) (`STH_galactic_war.56`)
- [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_galactic_war.57.md) (`STH_galactic_war.57`)

## Triggers (3)

Events this event fires:

- [Fleet destroyed by renegade warrior](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) (`STH_galactic_war.55`) - from option 2
- [Cowardly attack on \[klingon_bombed_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.56.md) (`STH_galactic_war.56`) - from option 2
- [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_galactic_war.57.md) (`STH_galactic_war.57`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 23.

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
- depth 21: [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`)
- depth 22: [Fleet destroyed by renegade warrior](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) (`STH_galactic_war.55`)
- depth 23: [Changeling in our ranks?](https://www.stnewhorizons.org/ai/events/STH_galactic_war.75.md) (`STH_galactic_war.75`) <- **this event**

## Flags set by this event

`klingon_cardassian_leader_01`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
