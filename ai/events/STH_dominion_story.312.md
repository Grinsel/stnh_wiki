# Rocks and Shoals

- **Type:** Event
- **ID:** `STH_dominion_story.312`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.312](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.312)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Rocks and Shoals (text key `STH_dominion_story.312.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The war continues to rage on, with both sides taking heavy losses. We have managed to bring a number of other empires to the negotiating table to join the war on our side.

We should focus on bringing at least one empire into the war to help defend the Quadrant.

## Trigger Conditions

The event can only fire if:

- Is at war with Target "the dominion"
- Country flag *"united_federation_of_planets"* is set OR Country flag *"dominion_war_country"* is set
- **None of these:**
  - Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"dominion_war_help"* (360 days)
- **Pick a random country:**
  - **Where:**
    - Is at peace
    - Country flag *"romulan_star_empire"* is set
    - **Not:** Country flag *"alpha_beta_empire_invited"* is set
  - Set country flag *"alpha_beta_empire_invited"* (5 days)
  - Set country flag *"alpha_beta_empire_1"* (5 days)
  - Remember this as target *"alpha_beta_empire_1"*
- **Pick a random country:**
  - **Where:**
    - Is at peace
    - Country flag *"alpha_beta_empire"* is set
    - **Not:** Country flag *"alpha_beta_empire_invited"* is set
    - **Not:** Country flag *"alpha_beta_empire_1"* is set
  - Set country flag *"alpha_beta_empire_invited"* (5 days)
  - Set country flag *"alpha_beta_empire_2"* (5 days)
  - Remember this as target *"alpha_beta_empire_2"*
- **Pick a random country:**
  - **Where:**
    - Is at peace
    - Country flag *"alpha_beta_empire"* is set
    - **Not:** Country flag *"alpha_beta_empire_invited"* is set
    - **Not:** Country flag *"alpha_beta_empire_1"* is set
    - **Not:** Country flag *"alpha_beta_empire_2"* is set
  - Set country flag *"alpha_beta_empire_invited"* (5 days)
  - Set country flag *"alpha_beta_empire_3"* (5 days)
  - Remember this as target *"alpha_beta_empire_3"*

## Options (7)

1. Invite \[alpha_beta_empire_1.GetName\].
2. Invite \[alpha_beta_empire_2.GetName\].
3. Invite \[alpha_beta_empire_3.GetName\].
4. Invite \[alpha_beta_empire_1.GetName\] and \[alpha_beta_empire_2.GetName\].
5. Invite \[alpha_beta_empire_1.GetName\] and \[alpha_beta_empire_3.GetName\].
6. Invite \[alpha_beta_empire_2.GetName\] and \[alpha_empire_3.GetName\].
7. We do not need support.

## Option 1 of 7: Invite \[alpha_beta_empire_1.GetName\].

Button text key: `STH_dominion_story.312.a`

### Shows if

The option is only shown if:

- Target "alpha beta empire 1" exists

### Effects

- Set country flag *"dominion_war_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_1"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_1"* (360 days)

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) (`STH_dominion_story.313`)

### Flags set

`alpha_beta_empire_invited_1`, `dominion_war_1`

## Option 2 of 7: Invite \[alpha_beta_empire_2.GetName\].

Button text key: `STH_dominion_story.312.b`

### Shows if

The option is only shown if:

- Target "alpha beta empire 2" exists

### Effects

- Set country flag *"dominion_war_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_2"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_2"* (360 days)

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) (`STH_dominion_story.313`)

### Flags set

`alpha_beta_empire_invited_2`, `dominion_war_1`

## Option 3 of 7: Invite \[alpha_beta_empire_3.GetName\].

Button text key: `STH_dominion_story.312.c`

### Shows if

The option is only shown if:

- Target "alpha beta empire 3" exists

### Effects

- Set country flag *"dominion_war_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_3"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_3"* (360 days)

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) (`STH_dominion_story.313`)

### Flags set

`alpha_beta_empire_invited_3`, `dominion_war_1`

## Option 4 of 7: Invite \[alpha_beta_empire_1.GetName\] and \[alpha_beta_empire_2.GetName\].

Button text key: `STH_dominion_story.312.d`

### Shows if

The option is only shown if:

- Target "alpha beta empire 1" exists
- Target "alpha beta empire 2" exists

### Effects

- Set country flag *"dominion_war_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_1"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_1"* (360 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_2"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_2"* (360 days)

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) (`STH_dominion_story.313`)

### Flags set

`alpha_beta_empire_invited_1`, `alpha_beta_empire_invited_2`, `dominion_war_1`

## Option 5 of 7: Invite \[alpha_beta_empire_1.GetName\] and \[alpha_beta_empire_3.GetName\].

Button text key: `STH_dominion_story.312.e`

### Shows if

The option is only shown if:

- Target "alpha beta empire 1" exists
- Target "alpha beta empire 3" exists

### Effects

- Set country flag *"dominion_war_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_1"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_1"* (360 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_3"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_3"* (360 days)

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) (`STH_dominion_story.313`)

### Flags set

`alpha_beta_empire_invited_1`, `alpha_beta_empire_invited_3`, `dominion_war_1`

## Option 6 of 7: Invite \[alpha_beta_empire_2.GetName\] and \[alpha_empire_3.GetName\].

Button text key: `STH_dominion_story.312.f`

### Shows if

The option is only shown if:

- Target "alpha beta empire 2" exists
- Target "alpha beta empire 3" exists

### Effects

- Set country flag *"dominion_war_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_2"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_2"* (360 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire_3"* is set
  - Trigger event [STH_dominion_story.313](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) after 1 days
  - Set country flag *"alpha_beta_empire_invited_3"* (360 days)

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) (`STH_dominion_story.313`)

### Flags set

`alpha_beta_empire_invited_2`, `alpha_beta_empire_invited_3`, `dominion_war_1`

## Option 7 of 7: We do not need support.

Button text key: `STH_dominion_story.312.z`

### Effects

- Set country flag *"dominion_war_1"*
- Massive Fixed Influence Reward: **yes**

### Flags set

`dominion_war_1`

## Triggered By (1)

Events that fire this event:

- [Favour the bold](https://www.stnewhorizons.org/ai/events/STH_dominion_story.310.md) (`STH_dominion_story.310`) - via option 1 "Battle stations."

## Triggers (1)

Events this event fires:

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.313.md) (`STH_dominion_story.313`) - from option 1, option 2, option 3, option 4, option 5, option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [Favour the bold](https://www.stnewhorizons.org/ai/events/STH_dominion_story.310.md) (`STH_dominion_story.310`)
- depth 12: [Rocks and Shoals](https://www.stnewhorizons.org/ai/events/STH_dominion_story.312.md) (`STH_dominion_story.312`) <- **this event**

## Flags set by this event

`alpha_beta_empire_1`, `alpha_beta_empire_2`, `alpha_beta_empire_3`, `alpha_beta_empire_invited`, `alpha_beta_empire_invited_1`, `alpha_beta_empire_invited_2`, `alpha_beta_empire_invited_3`, `dominion_war_1`, `dominion_war_help`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
