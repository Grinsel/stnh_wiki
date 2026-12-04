# A Sacrifice of Angels

- **Type:** Event
- **ID:** `STH_dominion_story.309`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.309](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.309)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** A Sacrifice of Angels (text key `STH_dominion_story.309.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar4` ([image](https://www.stnewhorizons.org/pictures/dominionWar4.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The Alpha Quadrant is rife for invasion and our fleets are ready to attack, we should look to secure the Bajoran wormhole regardless of any previous agreement as this would be key to ensuring that any reinforcements are available to us. We should be prepared that the powers of the Alpha Quadrant may band together to protect themselves, but they are no match to our superior forces.

We shall declare war on Cardassia's enemies and anyone blocking us from access to the Alpha Quadrant.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set
- **Any one of:**
  - Is player-controlled
  - **Not:** Global flag *"STH_canon_mode_on"* is set
  - **Target "quadrant invasion target":**
    - **None of the following:**
      - **Any Situation:**
        - Is Situation Type: The Gamma Quadrant.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country flag *"the_dominion"* is set
    - Is AI-controlled
- **Then do:**
  - **Random War:**
    - **Where:**
      - **Any one of:**
        - **Any War Participant:**
          - Country flag *"the_dominion"* is set
      - **None of the following:**
        - **Any War Participant:**
          - Is player-controlled
    - *Log: "\[This.GetName\] - War ended Dominon Arc"*
    - End War Effect: **yes**
- **If the following is true:**
  - **For any country where:**
    - Country flag *"klingon_empire"* is set
    - Is AI-controlled
- **Then do:**
  - **Random War:**
    - **Where:**
      - **Any one of:**
        - **Any War Participant:**
          - Country flag *"klingon_empire"* is set
      - **None of the following:**
        - **Any War Participant:**
          - Is player-controlled
    - *Log: "\[This.GetName\] - War ended Dominon Arc"*
    - End War Effect: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"quadrant_invasion_target"* is set
  - Remember this globally as target *"quadrant_invasion_target"*
  - Set country flag *"alpha_quadrant_dom_war"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_dom_enemy"* is set
  - Remember this as target *"quadrant_invasion_target_1"*
  - Trigger event [STH_dominion_story.314](https://www.stnewhorizons.org/ai/events/STH_dominion_story.314.md) after 2 days
  - Set country flag *"quadrant_invasion_target_1"*
- **If the following is true:**
  - **Not:** Target "quadrant invasion target" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"quadrant_invasion_defender"* is set
    - Remember this globally as target *"quadrant_invasion_target"*
    - Trigger event [STH_dominion_story.314](https://www.stnewhorizons.org/ai/events/STH_dominion_story.314.md) after 2 days
- **If the following is true:**
  - Global flag *"STH_canon_mode_on"* is set OR Global flag *"galactic_war_YES"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
      - Is AI-controlled
    - Remember this globally as target *"quadrant_invasion_target_kdf"*
    - Set country flag *"quadrant_invasion_target_kdf"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
      - Is AI-controlled
    - Remember this as target *"quadrant_invasion_target_ufp"*
    - Set country flag *"quadrant_invasion_target_ufp"*
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Quadrant Invasion Target 1
  - `days = 700`
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_dominion_story.325](https://www.stnewhorizons.org/ai/events/STH_dominion_story.325.md) after 4 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Trigger event [STH_dominion_story.326](https://www.stnewhorizons.org/ai/events/STH_dominion_story.326.md) after 4 days

## Options (1)

1. Declare war to conquer the Alpha Quadrant.

## Option 1 of 1: Declare war to conquer the Alpha Quadrant.

Button text key: `STH_dominion_story.309.a`

### Effects

- **Declare War:**
  - **Target:** event_target:quadrant_invasion_target
  - Attacker War Goal: Wg Quadrant Invasion
  - Name: Dominion Invasion Of The Alpha Quadrant
- **If the following is true:**
  - **For any country where:**
    - Country flag *"cardassian_union"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Join War: Event Target:The Dominion
  - **Pick a random country:**
    - **Where:**
      - Country flag *"dominion_war_country"* is set
    - Join War: Event Target:The Dominion
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: The Gamma Quadrant.
    - Abort Situation: This
- **If the following is true:**
  - Target "quadrant invasion target kdf" exists
- **Then do:**
  - **Target "quadrant invasion target kdf":**
    - Join War: Event Target:Quadrant Invasion Target
    - **Set War Goal:**
      - Type: Wg Quadrant Invasion Defence
      - **Target:** this
      - Enemy: Event Target:The Dominion
- **If the following is true:**
  - Target "quadrant invasion target ufp" exists
- **Then do:**
  - **Target "quadrant invasion target ufp":**
    - Join War: Event Target:Quadrant Invasion Target
    - **Set War Goal:**
      - Type: Wg Quadrant Invasion Defence
      - **Target:** this
      - Enemy: Event Target:The Dominion
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_story.360](https://www.stnewhorizons.org/ai/events/STH_dominion_story.360.md) after 90 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"quadrant_invasion_target_1"* is set
  - Join War: Event Target:Quadrant Invasion Target
- **Every Relation:**
  - **Where:**
    - Is at peace
    - **Any one of:**
      - Country flag *"klingon_empire"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"breen_confederacy"* is set
      - Country flag *"lyran_star_empire"* is set
      - Country flag *"ferengi_alliance"* is set
      - Country flag *"tholian_assembly"* is set
      - Country flag *"sona_command"* is set
      - Country flag *"kzinti_empire"* is set
    - Is independent
    - **Not:** Is the same as The root scope -> The source
  - Trigger event [STH_dominion_story.322](https://www.stnewhorizons.org/ai/events/STH_dominion_story.322.md) after 3 days

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.322.md) (`STH_dominion_story.322`)
- [Alpha Quadrant Expansion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.360.md) (`STH_dominion_story.360`)

## Triggered By (1)

Events that fire this event:

- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`) - via option 1 "Time for war."

## Triggers (5)

Events this event fires:

- [Cardassian revenge](https://www.stnewhorizons.org/ai/events/STH_dominion_story.314.md) (`STH_dominion_story.314`) - from the event's own effects (not a specific option)
- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.322.md) (`STH_dominion_story.322`) - from option 1
- [Message from the Klingons](https://www.stnewhorizons.org/ai/events/STH_dominion_story.325.md) (`STH_dominion_story.325`) - from the event's own effects (not a specific option)
- [Message from the Federation](https://www.stnewhorizons.org/ai/events/STH_dominion_story.326.md) (`STH_dominion_story.326`) - from the event's own effects (not a specific option)
- [Alpha Quadrant Expansion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.360.md) (`STH_dominion_story.360`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 11: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`) <- **this event**

## Flags set by this event

`alpha_quadrant_dom_war`, `quadrant_invasion_target_1`, `quadrant_invasion_target_kdf`, `quadrant_invasion_target_ufp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
