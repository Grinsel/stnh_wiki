# Changeling uncovered in our ranks!

- **Type:** Event
- **ID:** `STH_galactic_war.67`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.67](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.67)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Changeling uncovered in our ranks! (text key `STH_galactic_war.67.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_changling_discovered` ([image](https://www.stnewhorizons.org/pictures/klingon_changling.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

We have been approached by \[klingon_changling_exposer.GetName\], they are telling us they had a team of operatives undercover at the Order of the Bat'leth ceremony where they have evidence that \[klingon_cardassian_leader_01.GetName\] is infact a Changeling spy. If true this calls into question all of the evidence presented against the Cardassian Union and poses clear evidence that The Dominion is targetting our own Empire.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Is the same as Target "klingon empire"
  - Remember this globally as target *"kdf_card_war"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_changling_exposer"* is set
  - Remember this as target *"klingon_changling_exposer"*

## Options (3)

1. Execute it and end the war.
2. Execute it but remain at war.
3. These are just lies.

## Option 1 of 3: Execute it and end the war.

Button text key: `STH_galactic_war.67.a`

### Effects

- Large Fixed Unity Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"klingon_cardassian_leader_01"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Is the same as Target "klingon empire"
  - End War Effect: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Set country flag *"klingon_cardassian_war_defeat"*
  - Trigger event [STH_galactic_war.68](https://www.stnewhorizons.org/ai/events/STH_galactic_war.68.md) after 1 days
  - Trigger event [STH_cardassian_story.0](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md) after 30 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_changling_exposer"* is set
  - Trigger event [STH_galactic_war.69](https://www.stnewhorizons.org/ai/events/STH_galactic_war.69.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x1000)** if Canon Mode Activated:

### Triggers events

- [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md)
- [Klingons withdraw from War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.68.md) (`STH_galactic_war.68`)
- [Klingons withdraw from War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.69.md) (`STH_galactic_war.69`)

### Flags set

`klingon_cardassian_war_defeat`

## Option 2 of 3: Execute it but remain at war.

Button text key: `STH_galactic_war.67.b`

### Effects

- Large Fixed Unity Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"klingon_cardassian_leader_01"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_changling_exposer"* is set
  - Trigger event [STH_galactic_war.70](https://www.stnewhorizons.org/ai/events/STH_galactic_war.70.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Klingons remain at war](https://www.stnewhorizons.org/ai/events/STH_galactic_war.70.md) (`STH_galactic_war.70`)

## Option 3 of 3: These are just lies.

Button text key: `STH_galactic_war.67.c`

### Effects

- Massive Fixed Influence Reward: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_changling_exposer"* is set
  - Trigger event [STH_galactic_war.71](https://www.stnewhorizons.org/ai/events/STH_galactic_war.71.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.5`

### Triggers events

- [Klingons remain at war](https://www.stnewhorizons.org/ai/events/STH_galactic_war.71.md) (`STH_galactic_war.71`)

## Triggered By (1)

Events that fire this event:

- [Changeling Presence Revealed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.66.md) (`STH_galactic_war.66`) - via option 1 "Reveal the Changeling, push for peace.", option 2 "Disclose the Changeling."

## Triggers (5)

Events this event fires:

- [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md) - from option 1
- [Klingons withdraw from War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.68.md) (`STH_galactic_war.68`) - from option 1
- [Klingons withdraw from War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.69.md) (`STH_galactic_war.69`) - from option 1
- [Klingons remain at war](https://www.stnewhorizons.org/ai/events/STH_galactic_war.70.md) (`STH_galactic_war.70`) - from option 2
- [Klingons remain at war](https://www.stnewhorizons.org/ai/events/STH_galactic_war.71.md) (`STH_galactic_war.71`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 20.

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
- depth 20: [Changeling uncovered in our ranks!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) (`STH_galactic_war.67`) <- **this event**

## Flags set by this event

`klingon_cardassian_war_defeat`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
