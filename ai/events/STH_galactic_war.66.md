# Changeling Presence Revealed

- **Type:** Event
- **ID:** `STH_galactic_war.66`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.66](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.66)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Changeling Presence Revealed (text key `STH_galactic_war.66.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_changling_discovered` ([image](https://www.stnewhorizons.org/pictures/klingon_changling.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

\[klingon_cardassian_concerned.GetName\] has reported back from the Order of the Bat'leth ceremony they have uncovered a changeling spy masquerading as \[klingon_cardassian_leader_01.GetName\], a leader who has been a big supporter and influencer on the Klingon war efforts.

Exposing the Changeling could well convince the Klingons to back down from their war if they become aware that they have gone to war under false pretences.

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

## Options (3)

1. Reveal the Changeling, push for peace.
2. Disclose the Changeling.
3. Disclose the Changeling.

## Option 1 of 3: Reveal the Changeling, push for peace.

Button text key: `STH_galactic_war.66.a`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"klingon_empire"* is set
  - Is at war with Target "cardassian union"

### Effects

- Huge Political Bundle: **yes**
- Set country flag *"klingon_changling_exposer"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Set country flag *"klingon_changling_exposed"*
    - Trigger event [STH_galactic_war.67](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) after 1 days
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"klingon_cardassian_leader_01"* is set
      - **The species:**
        - Remember this as target *"replacedSpecies"*
      - Change Species: Event Target:FounderSpecies
      - Change Leader Portrait: Event Target:ReplacedSpecies
      - Set leader flag *"changeling_infiltrator_for:@Root"*
      - Set leader flag *"changeling_infiltrator"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x10)** if
  - Country flag *"united_federation_of_planets"* is set OR Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic

### Triggers events

- [Changeling uncovered in our ranks!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) (`STH_galactic_war.67`)

### Flags set

`changeling_infiltrator`, `changeling_infiltrator_for:@Root`, `klingon_changling_exposed`, `klingon_changling_exposer`

## Option 2 of 3: Disclose the Changeling.

Button text key: `STH_galactic_war.66.c`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"klingon_empire"* is set
  - Is at war with Target "cardassian union"

### Effects

- Huge Political Bundle: **yes**
- Set country flag *"klingon_changling_exposer"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Set country flag *"klingon_changling_exposed"*
    - Trigger event [STH_galactic_war.67](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) after 1 days
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"klingon_cardassian_leader_01"* is set
      - **The species:**
        - Remember this as target *"replacedSpecies"*
      - Change Species: Event Target:FounderSpecies
      - Change Leader Portrait: Event Target:ReplacedSpecies
      - Set leader flag *"changeling_infiltrator_for:@Root"*
      - Set leader flag *"changeling_infiltrator"*
- **Join War On Side:**
  - War: Event Target:Kdf Card War
  - Side: Event Target:Klingon Empire

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x10)** if
  - Country flag *"romulan_star_empire"* is set OR Has **Militarist** ethic OR Has **Fanatic Militarist** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Triggers events

- [Changeling uncovered in our ranks!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) (`STH_galactic_war.67`)

### Flags set

`changeling_infiltrator`, `changeling_infiltrator_for:@Root`, `klingon_changling_exposed`, `klingon_changling_exposer`

## Option 3 of 3: Disclose the Changeling.

Button text key: `STH_galactic_war.66.c`

### Shows if

The option is only shown if:

- **None of the following:**
  - **For any country where:**
    - Country flag *"klingon_empire"* is set
    - Is at war with Target "cardassian union"

### Effects

- Huge Political Bundle: **yes**
- Set country flag *"klingon_changling_exposer"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Set country flag *"klingon_changling_exposed"*
    - Trigger event [STH_galactic_war.74](https://www.stnewhorizons.org/ai/events/STH_galactic_war.74.md) after 1 days
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"klingon_cardassian_leader_01"* is set
      - **The species:**
        - Remember this as target *"replacedSpecies"*
      - Change Species: Event Target:FounderSpecies
      - Change Leader Portrait: Event Target:ReplacedSpecies
      - Set leader flag *"changeling_infiltrator_for:@Root"*
      - Set leader flag *"changeling_infiltrator"*

### Triggers events

- [Failed to complete Operation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.74.md) (`STH_galactic_war.74`)

### Flags set

`changeling_infiltrator`, `changeling_infiltrator_for:@Root`, `klingon_changling_exposed`, `klingon_changling_exposer`

## Triggered By (1)

Events that fire this event:

- [Concerning news from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.65.md) (`STH_galactic_war.65`) - via option 2 "Approve the mission."

## Triggers (2)

Events this event fires:

- [Changeling uncovered in our ranks!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) (`STH_galactic_war.67`) - from option 1, option 2
- [Failed to complete Operation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.74.md) (`STH_galactic_war.74`) - from option 3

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
- depth 20: [Changeling uncovered in our ranks!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) (`STH_galactic_war.67`)
- depth 21: [Changeling Presence Revealed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.66.md) (`STH_galactic_war.66`) <- **this event**

## Flags set by this event

`changeling_infiltrator`, `changeling_infiltrator_for:@Root`, `klingon_cardassian_leader_01`, `klingon_changling_exposed`, `klingon_changling_exposer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
