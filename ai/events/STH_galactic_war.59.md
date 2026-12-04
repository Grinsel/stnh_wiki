# Cardassia rejects our demands

- **Type:** Event
- **ID:** `STH_galactic_war.59`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.59](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.59)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Cardassia rejects our demands (text key `STH_galactic_war.59.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_cardassian_war_1` ([image](https://www.stnewhorizons.org/pictures/klingon_cardassian_war.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

It appears those miserable petaQ on Cardassia have more of a backbone then we gave them credit for, either that or the Founders have given them some fighting spirit. Their refusal to give up their leadership is just more evidence that they have been replaced by Changelings. We should make good on our promise of war, our warriors are eager for the taste of battle.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Options (2)

1. To the glorious battle ahead.
2. There will be no battle today.

## Option 1 of 2: To the glorious battle ahead.

Button text key: `STH_galactic_war.59.a`

### Effects

- Medium Political Bundle: **yes**
- Set country flag *"leadership_change_event_attacker"*
- Trigger event [STH_galactic_war.60](https://www.stnewhorizons.org/ai/events/STH_galactic_war.60.md) after 3 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Set country flag *"leadership_change_event_defender"*
    - Trigger event [STH_galactic_war.60](https://www.stnewhorizons.org/ai/events/STH_galactic_war.60.md) after 4 days
- **Add Casus Belli:**
  - Type: Cb Leadership Change Event
  - Who: Event Target:Cardassian Union
  - `days = 400`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.60.md) (`STH_galactic_war.60`)

### Flags set

`leadership_change_event_attacker`, `leadership_change_event_defender`

## Option 2 of 2: There will be no battle today.

Button text key: `STH_galactic_war.59.b`

### Effects

- Gain Unity -50, Influence -50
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

- `factor = 5`

### Triggers events

- [Fleet destroyed by renegade warrior](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) (`STH_galactic_war.55`)
- [Cowardly attack on \[klingon_bombed_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.56.md) (`STH_galactic_war.56`)
- [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_galactic_war.57.md) (`STH_galactic_war.57`)

## Triggered By (2)

Events that fire this event:

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) (`STH_galactic_war.52`) - via option 2 "You'll have to take them by force!"
- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`) - via option 3 "We will not join you in war."

## Triggers (4)

Events this event fires:

- [Fleet destroyed by renegade warrior](https://www.stnewhorizons.org/ai/events/STH_galactic_war.55.md) (`STH_galactic_war.55`) - from option 2
- [Cowardly attack on \[klingon_bombed_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.56.md) (`STH_galactic_war.56`) - from option 2
- [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_galactic_war.57.md) (`STH_galactic_war.57`) - from option 2
- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.60.md) (`STH_galactic_war.60`) - from option 1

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
- depth 21: [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`) <- **this event**

## Flags set by this event

`leadership_change_event_attacker`, `leadership_change_event_defender`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
