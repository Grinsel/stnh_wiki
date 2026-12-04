# Covert team fails in its mission

- **Type:** Event
- **ID:** `STH_galactic_war.72`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.72](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Covert team fails in its mission (text key `STH_galactic_war.72.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonLeadership3` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership3.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

News back from Q'onoS is not good, our teams attempted to infiltrate the Order of the Bat'leth ceremony within the halls of the Klingon high chambers however they were caught and arrested by a team of security agents from the Klingon Defence Force led by \[klingon_cardassian_leader_01.GetName\].

After several hours negotiations our team have been returned to us alive, but our credibility has been severely damaged.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"klingon_cardassian_failed_expose"*
- Set country flag *"event_target:klingon_cardassian_failed_expose"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_galactic_war.73](https://www.stnewhorizons.org/ai/events/STH_galactic_war.73.md) after 1 days
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"klingon_cardassian_leader_01"* is set
    - **The species:**
      - Remember this as target *"replacedSpecies"*
    - Change Species: Event Target:FounderSpecies
    - Change Leader Portrait: Event Target:ReplacedSpecies
    - Set leader flag *"changeling_infiltrator_for:@Root"*
    - Set leader flag *"changeling_infiltrator"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "klingon cardassian failed expose"
  - **Add Trust:**
    - `amount = -50`
    - Who: Event Target:Klingon Cardassian Failed Expose

## Triggered By (1)

Events that fire this event:

- [Concerning news from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.65.md) (`STH_galactic_war.65`) - via option 2 "Approve the mission."

## Triggers (1)

Events this event fires:

- [Undercover team captured](https://www.stnewhorizons.org/ai/events/STH_galactic_war.73.md) (`STH_galactic_war.73`) - from the event's own effects (not a specific option)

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
- depth 20: [Changeling uncovered in our ranks!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) (`STH_galactic_war.67`)
- depth 21: [Changeling Presence Revealed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.66.md) (`STH_galactic_war.66`)
- depth 22: [Concerning news from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.65.md) (`STH_galactic_war.65`)
- depth 23: [Covert team fails in its mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.72.md) (`STH_galactic_war.72`) <- **this event**

## Flags set by this event

`changeling_infiltrator`, `changeling_infiltrator_for:@Root`, `event_target:klingon_cardassian_failed_expose`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
