# Concerning news from Q'onoS

- **Type:** Event
- **ID:** `STH_galactic_war.65`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.65](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.65)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Concerning news from Q'onoS (text key `STH_galactic_war.65.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\] I am \[klingon_cardassian_concerned.GetName\] and bring you worrying news from the Klingon Empire. My sources suggest that a prominant leader within the Klingon Empire has been replaced by a Changeling and they are attempting to destablise the quadrant, as a prelude to war, by driving a war between Cardassia and the Klingon Empire.

We request permission to go on an undercover mission to reveal the full nature of this infiltration of the Klingons.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"romulan_star_empire"* is set OR Country flag *"breen_confederacy"* is set OR Country flag *"tholian_assembly"* is set
- Is player-controlled
- **For any country where:**
  - Country flag *"klingon_empire"* is set
  - Is at war with Target "cardassian union"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - Has trait **Emissary of the Prophets**
  - Set leader flag *"klingon_cardassian_concerned"*
  - Remember this globally as target *"klingon_cardassian_concerned"*
- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - **The planet:**
        - Has Carrier Flag: Planet Bajor
  - Remember this globally as target *"changling_mission_planet"*

## Options (2)

1. Approve the mission.
2. Approve the mission.

## Option 1 of 2: Approve the mission.

Button text key: `STH_galactic_war.65.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Remember this as target *"kdf_cardassian_intervene_country"*
- Set country flag *"kdf_cardassian_intervene_country"*
- **Enable special project:**
  - Name: Undercover mission to Klingon Homeworld
  - Location: Event Target:Changling Mission Planet

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Flags set

`kdf_cardassian_intervene_country`

## Option 2 of 2: Approve the mission.

Button text key: `STH_galactic_war.65.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Remember this as target *"kdf_cardassian_intervene_country"*
- Set country flag *"kdf_cardassian_intervene_country"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"kdf_cardassian_intervene_country"* is set
  - **Randomly choose one of:**
    - **30:**
      - **Modifier:**
        - `add = 50`
        - **For any owned leader where:**
          - Leader flag *"klingon_cardassian_concerned"* is set
          - Is Hero: **yes**
      - **Modifier:**
        - `add = 100`
        - **For any owned leader where:**
          - Leader flag *"klingon_cardassian_concerned"* is set
          - Leader flag *"the_emissary"* is set
      - **Modifier:**
        - `add = 20`
        - **For any owned leader where:**
          - Leader flag *"klingon_cardassian_concerned_01"* is set
          - Has Total Skill: more than 3
      - Trigger event [STH_galactic_war.66](https://www.stnewhorizons.org/ai/events/STH_galactic_war.66.md) after 1 days
    - **10:**
      - **Modifier:**
        - `add = 20`
        - **For any owned leader where:**
          - Leader flag *"klingon_cardassian_concerned_01"* is set
          - Has Total Skill: fewer than 2
      - Trigger event [STH_galactic_war.72](https://www.stnewhorizons.org/ai/events/STH_galactic_war.72.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Changeling Presence Revealed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.66.md) (`STH_galactic_war.66`)
- [Covert team fails in its mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.72.md) (`STH_galactic_war.72`)

### Flags set

`kdf_cardassian_intervene_country`

## Triggered By (1)

Events that fire this event:

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.60.md) (`STH_galactic_war.60`) - via option 1 "Prepare the fleets for combat."

## Triggers (2)

Events this event fires:

- [Changeling Presence Revealed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.66.md) (`STH_galactic_war.66`) - from option 2
- [Covert team fails in its mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.72.md) (`STH_galactic_war.72`) - from option 2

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
- depth 20: [Changeling uncovered in our ranks!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) (`STH_galactic_war.67`)
- depth 21: [Changeling Presence Revealed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.66.md) (`STH_galactic_war.66`)
- depth 22: [Concerning news from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.65.md) (`STH_galactic_war.65`) <- **this event**

## Flags set by this event

`kdf_cardassian_intervene_country`, `klingon_cardassian_concerned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
