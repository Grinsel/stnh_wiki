# Incoming Message from Q'onoS

- **Type:** Event
- **ID:** `STH_galactic_war.60`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.60](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Incoming Message from Q'onoS (text key `STH_galactic_war.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Cardassian Fools! We offered to take care of your Changeling problem, but you rejected our offer. Now you will face us on the battlefield where the songs of our victories against your ships will fill the halls of Sto-Vo-Kor with songs for years to come. Prepare to meet your end! To War!

## Options (1)

1. Prepare the fleets for combat.

## Option 1 of 1: Prepare the fleets for combat.

Button text key: `STH_galactic_war.60.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Declare War:**
    - **Target:** event_target:cardassian_union
    - Attacker War Goal: Wg Leadership Change Event
    - Name: Klingon Purge Of Cardassian Leadership
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with Target "cardassian union"
      - **None of these:**
        - Is the same as Target "klingon empire"
    - Trigger event [STH_galactic_war.77](https://www.stnewhorizons.org/ai/events/STH_galactic_war.77.md) after 2 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set OR Country flag *"romulan_star_empire"* is set OR Country flag *"breen_confederacy"* is set OR Country flag *"tholian_assembly"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10000`
        - Is player-controlled
    - Trigger event [STH_galactic_war.65](https://www.stnewhorizons.org/ai/events/STH_galactic_war.65.md) after 10 days (random delay up to 10 days)
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"klingon_empire"* is set
      - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_galactic_war.61](https://www.stnewhorizons.org/ai/events/STH_galactic_war.61.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [`STH_galactic_war.61`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.61.md)
- [Concerning news from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.65.md) (`STH_galactic_war.65`)
- [The Klingon Empire declares war against Cardassia](https://www.stnewhorizons.org/ai/events/STH_galactic_war.77.md) (`STH_galactic_war.77`)

## Triggered By (1)

Events that fire this event:

- [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`) - via option 1 "To the glorious battle ahead."

## Triggers (3)

Events this event fires:

- [`STH_galactic_war.61`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.61.md) - from option 1
- [Concerning news from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.65.md) (`STH_galactic_war.65`) - from option 1
- [The Klingon Empire declares war against Cardassia](https://www.stnewhorizons.org/ai/events/STH_galactic_war.77.md) (`STH_galactic_war.77`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 22.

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
- depth 22: [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.60.md) (`STH_galactic_war.60`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
