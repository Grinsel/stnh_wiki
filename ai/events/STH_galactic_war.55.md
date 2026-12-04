# Fleet destroyed by renegade warrior

- **Type:** Event
- **ID:** `STH_galactic_war.55`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.55](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Fleet destroyed by renegade warrior (text key `STH_galactic_war.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

My Chancellor, there is worrying news from the \[changeling_klingon_fleet.GetName\] it appears that one of our Generals, \[klingon_changeling_infiltrator.GetName\] lost their mind and dishonorable opened fire on our ships taking them by surprise, the attack was ended when \[klingon_changeling_infiltrator.GetHerHis\] ship self destructed destroying the rest of the fleet.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - The leader exists
    - **The leader:**
      - Leader flag *"changeling_infiltrator"* is set
      - Leader flag *"klingon_cardassian_leader_01"* is set
  - Remember this as target *"changeling_klingon_fleet"*
  - Set fleet flag *"changeling_klingon_fleet"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"klingon_cardassian_leader_01"* is set
  - **The species:**
    - Remember this as target *"replacedSpecies"*
  - Change Species: Event Target:FounderSpecies
  - Change Leader Portrait: Event Target:ReplacedSpecies
  - Set leader flag *"changeling_infiltrator_for:@Root"*
  - Set leader flag *"changeling_infiltrator"*
  - Remember this as target *"klingon_changeling_infiltrator"*

## Options (1)

1. Cowardly petaQ.

## Option 1 of 1: Cowardly petaQ.

Button text key: `STH_galactic_war.55.a`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"changeling_klingon_fleet"* is set
  - Destroy Fleet: THIS

## Triggered By (3)

Events that fire this event:

- [Suspicious Activities within the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_galactic_war.51.md) (`STH_galactic_war.51`) - via option 3 "Dismiss the idea."
- [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`) - via option 2 "There will be no battle today."
- [Changeling in our ranks?](https://www.stnewhorizons.org/ai/events/STH_galactic_war.75.md) (`STH_galactic_war.75`) - via option 2 "These are just lies."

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
- depth 22: [Fleet destroyed by renegade warrior](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) (`STH_galactic_war.55`) <- **this event**

## Flags set by this event

`changeling_infiltrator`, `changeling_infiltrator_for:@Root`, `changeling_klingon_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
