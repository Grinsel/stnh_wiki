# Call ally to war

- **Type:** Event
- **ID:** `STH_galactic_war.62`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.62](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Call ally to war (text key `STH_galactic_war.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_cardassian_war_1` ([image](https://www.stnewhorizons.org/pictures/klingon_cardassian_war.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Our warriors need no assistance in defeating these Cardassian Ha'DIbaH, however we fight for the future of the quadrant our allies should be given a chance to join us in the glorious conquest of the Cardassians and deal a mighty blow against the Dominion.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Country flag *"significant_power"* is set
    - **None of these:**
      - Country flag *"cardassian_union"* is set
      - Country flag *"klingon_empire"* is set
  - Remember this as target *"war_ally_choice_1"*
  - Set country flag *"war_ally_choice_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Country flag *"significant_power"* is set
    - **None of these:**
      - Country flag *"klingon_empire"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"war_ally_choice_1"* is set
  - Remember this as target *"war_ally_choice_2"*
  - Set country flag *"war_ally_choice_2"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Country flag *"significant_power"* is set
    - **None of these:**
      - Country flag *"klingon_empire"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"war_ally_choice_1"* is set
      - Country flag *"war_ally_choice_2"* is set
  - Remember this as target *"war_ally_choice_3"*
  - Set country flag *"war_ally_choice_3"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Country flag *"significant_power"* is set
    - **None of these:**
      - Country flag *"klingon_empire"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"war_ally_choice_1"* is set
      - Country flag *"war_ally_choice_2"* is set
      - Country flag *"war_ally_choice_3"* is set
  - Remember this as target *"war_ally_choice_4"*
  - Set country flag *"war_ally_choice_4"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Country flag *"significant_power"* is set
    - **None of these:**
      - Country flag *"klingon_empire"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"war_ally_choice_1"* is set
      - Country flag *"war_ally_choice_2"* is set
      - Country flag *"war_ally_choice_3"* is set
      - Country flag *"war_ally_choice_4"* is set
  - Remember this as target *"war_ally_choice_5"*
  - Set country flag *"war_ally_choice_5"*

## Options (6)

1. \[war_ally_choice_1.GetName\].
2. \[war_ally_choice_2.GetName\].
3. \[war_ally_choice_3.GetName\].
4. \[war_ally_choice_4.GetName\].
5. \[war_ally_choice_5.GetName\].
6. We go alone.

## Option 1 of 6: \[war_ally_choice_1.GetName\].

Button text key: `STH_galactic_war.62.a`

### Shows if

The option is only shown if:

- Target "war ally choice 1" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"war_ally_choice_1"* is set
  - Trigger event [STH_galactic_war.63](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) after 2 days
  - Set country flag *"klingon_cardassian_war_ally"*

### Triggers events

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`)

### Flags set

`klingon_cardassian_war_ally`

## Option 2 of 6: \[war_ally_choice_2.GetName\].

Button text key: `STH_galactic_war.62.b`

### Shows if

The option is only shown if:

- Target "war ally choice 2" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"war_ally_choice_2"* is set
  - Trigger event [STH_galactic_war.63](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) after 2 days
  - Set country flag *"klingon_cardassian_war_ally"*

### Triggers events

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`)

### Flags set

`klingon_cardassian_war_ally`

## Option 3 of 6: \[war_ally_choice_3.GetName\].

Button text key: `STH_galactic_war.62.c`

### Shows if

The option is only shown if:

- Target "war ally choice 3" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"war_ally_choice_3"* is set
  - Trigger event [STH_galactic_war.63](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) after 2 days
  - Set country flag *"klingon_cardassian_war_ally"*

### Triggers events

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`)

### Flags set

`klingon_cardassian_war_ally`

## Option 4 of 6: \[war_ally_choice_4.GetName\].

Button text key: `STH_galactic_war.62.d`

### Shows if

The option is only shown if:

- Target "war ally choice 4" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"war_ally_choice_4"* is set
  - Trigger event [STH_galactic_war.63](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) after 2 days
  - Set country flag *"klingon_cardassian_war_ally"*

### Triggers events

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`)

### Flags set

`klingon_cardassian_war_ally`

## Option 5 of 6: \[war_ally_choice_5.GetName\].

Button text key: `STH_galactic_war.62.e`

### Shows if

The option is only shown if:

- Target "war ally choice 5" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"war_ally_choice_5"* is set
  - Trigger event [STH_galactic_war.63](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) after 2 days
  - Set country flag *"klingon_cardassian_war_ally"*

### Triggers events

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`)

### Flags set

`klingon_cardassian_war_ally`

## Option 6 of 6: We go alone.

Button text key: `STH_galactic_war.62.f`

## Triggers (1)

Events this event fires:

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`) - from option 1, option 2, option 3, option 4, option 5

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
- depth 22: [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`)
- depth 23: [Call ally to war](https://www.stnewhorizons.org/ai/events/STH_galactic_war.62.md) (`STH_galactic_war.62`) <- **this event**

## Flags set by this event

`klingon_cardassian_war_ally`, `war_ally_choice_1`, `war_ally_choice_2`, `war_ally_choice_3`, `war_ally_choice_4`, `war_ally_choice_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
