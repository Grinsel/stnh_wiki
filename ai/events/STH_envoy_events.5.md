# Envoy Assassination

- **Type:** Event
- **ID:** `STH_envoy_events.5`
- **Listed in:** [Events > STH_envoy_events](https://www.stnewhorizons.org/ai/events/groups/sth-envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.5](https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_envoy_events` (faction: generic, category: misc, 10 events)
- **Title:** Envoy Assassination (text key `STH_envoy_events.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_envoy_flavour.txt`

## Description

Our spies have identified several envoys that are actively working against the interests of \[Root.GetName\] and promoting the interests of their own states. There is an upcoming diplomatic conference that will involve the envoys and ambassadors from multiple different states and empires. This presents itself as an excellent opportunity to assassinate a foreign envoy and set back one of our rivals diplomatic efforts.

Our security services have compelled a list of envoys that will be at the conference, we will identify any envoys deliberately targeting us in red.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Is Infester: **no**
- Is a normal country
- Has origin **Intrigue** OR Has Obsidian Order: OR Has Tal Shiar:
- Is not a Gestalt Consciousness
- **None of these:**
  - Has **Fanatic Egalitarian** ethic
  - Has **Xenophile** ethic
  - Has **Fanatic Xenophile** ethic
- **Not:** Country flag *"recent_envoy_event"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"envoy_assassins"* (35 days)
- **Random Relation:**
  - **Where:**
    - Is Harming Relations With: Root
  - Set country flag *"envoy_target_country_1"* (30 days)
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Harm Relations
        - **Target:** root
    - **The owner:**
      - Remember this as target *"envoy_target_1_owner"*
    - Remember this as target *"envoy_target_1"*
    - **Set Timed Leader Flag:**
      - Flag: Envoy Target Leader 1
      - `days = 30`
- **Random Relation:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Infester: **no**
    - **Not:** Country flag *"envoy_target_country_1"* is set
  - Set country flag *"envoy_target_country_2"* (30 days)
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
    - Remember this as target *"envoy_target_2"*
    - **The owner:**
      - Remember this as target *"envoy_target_2_owner"*
    - **Set Timed Leader Flag:**
      - Flag: Envoy Target Leader 2
      - `days = 30`
- **Random Relation:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Infester: **no**
    - **None of these:**
      - Country flag *"envoy_target_country_1"* is set
      - Country flag *"envoy_target_country_2"* is set
  - Set country flag *"envoy_target_country_3"* (30 days)
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
    - Remember this as target *"envoy_target_3"*
    - **The owner:**
      - Remember this as target *"envoy_target_3_owner"*
    - **Set Timed Leader Flag:**
      - Flag: Envoy Target Leader 3
      - `days = 30`
- **Random Relation:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Infester: **no**
    - **None of these:**
      - Country flag *"envoy_target_country_1"* is set
      - Country flag *"envoy_target_country_2"* is set
      - Country flag *"envoy_target_country_3"* is set
  - Set country flag *"envoy_target_country_4"* (30 days)
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
    - Remember this as target *"envoy_target_4"*
    - **The owner:**
      - Remember this as target *"envoy_target_4_owner"*
    - **Set Timed Leader Flag:**
      - Flag: Envoy Target Leader 4
      - `days = 30`
- **Random Relation:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Infester: **no**
    - **None of these:**
      - Country flag *"envoy_target_country_1"* is set
      - Country flag *"envoy_target_country_2"* is set
      - Country flag *"envoy_target_country_3"* is set
      - Country flag *"envoy_target_country_4"* is set
  - Set country flag *"envoy_target_country_5"* (30 days)
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
    - Remember this as target *"envoy_target_4"*
    - **The owner:**
      - Remember this as target *"envoy_target_5_owner"*
    - **Set Timed Leader Flag:**
      - Flag: Envoy Target Leader 5
      - `days = 30`

## Options (7)

1. Kill Envoy \[envoy_target_1.GetName\] from \[envoy_target_1.owner.GetName\].
2. Kill Envoy \[envoy_target_2.GetName\] from \[envoy_target_2.owner.GetName\].
3. Kill Envoy \[envoy_target_3.GetName\] from \[envoy_target_3.owner.GetName\].
4. Kill Envoy \[envoy_target_4.GetName\] from \[envoy_target_4.owner.GetName\].
5. Kill Envoy \[envoy_target_5.GetName\] from \[envoy_target_5.owner.GetName\].
6. Revised List.
7. Close.

## Option 1 of 7: Kill Envoy \[envoy_target_1.GetName\] from \[envoy_target_1.owner.GetName\].

Button text key: `STH_envoy_events.5.a`

### Shows if

The option is only shown if:

- Target "envoy target 1" exists

### Effects

- Set country flag *"recent_envoy_event"* (2200 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"envoy_target_leader_1"* is set
  - Set leader flag *"dead_envoy_walking"*
  - **The owner:**
    - Trigger event [STH_envoy_events.6](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) after 3 days

### Triggers events

- [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md)

### Flags set

`dead_envoy_walking`, `recent_envoy_event`

## Option 2 of 7: Kill Envoy \[envoy_target_2.GetName\] from \[envoy_target_2.owner.GetName\].

Button text key: `STH_envoy_events.5.b`

### Shows if

The option is only shown if:

- Target "envoy target 2" exists

### Effects

- Set country flag *"recent_envoy_event"* (2200 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"envoy_target_leader_2"* is set
  - Set leader flag *"dead_envoy_walking"*
  - **The owner:**
    - Trigger event [STH_envoy_events.6](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) after 3 days

### Triggers events

- [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md)

### Flags set

`dead_envoy_walking`, `recent_envoy_event`

## Option 3 of 7: Kill Envoy \[envoy_target_3.GetName\] from \[envoy_target_3.owner.GetName\].

Button text key: `STH_envoy_events.5.c`

### Shows if

The option is only shown if:

- Target "envoy target 3" exists

### Effects

- Set country flag *"recent_envoy_event"* (2200 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"envoy_target_leader_3"* is set
  - Set leader flag *"dead_envoy_walking"*
  - **The owner:**
    - Trigger event [STH_envoy_events.6](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) after 3 days

### Triggers events

- [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md)

### Flags set

`dead_envoy_walking`, `recent_envoy_event`

## Option 4 of 7: Kill Envoy \[envoy_target_4.GetName\] from \[envoy_target_4.owner.GetName\].

Button text key: `STH_envoy_events.5.d`

### Shows if

The option is only shown if:

- Target "envoy target 4" exists

### Effects

- Set country flag *"recent_envoy_event"* (2200 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"envoy_target_leader_4"* is set
  - Set leader flag *"dead_envoy_walking"*
  - **The owner:**
    - Trigger event [STH_envoy_events.6](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) after 3 days

### Triggers events

- [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md)

### Flags set

`dead_envoy_walking`, `recent_envoy_event`

## Option 5 of 7: Kill Envoy \[envoy_target_5.GetName\] from \[envoy_target_5.owner.GetName\].

Button text key: `STH_envoy_events.5.e`

### Shows if

The option is only shown if:

- Target "envoy target 5" exists

### Effects

- Set country flag *"recent_envoy_event"* (2200 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"envoy_target_leader_5"* is set
  - Set leader flag *"dead_envoy_walking"*
  - **The owner:**
    - Trigger event [STH_envoy_events.6](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) after 3 days

### Triggers events

- [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md)

### Flags set

`dead_envoy_walking`, `recent_envoy_event`

## Option 6 of 7: Revised List.

Button text key: `STH_envoy_events.5.f`

### Effects

- Trigger event [STH_envoy_events.5](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md)

### Triggers events

- [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`)

## Option 7 of 7: Close.

Button text key: `STH_envoy_events.5.g`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`) - via option 6 "Revised List."

## Triggers (2)

Events this event fires:

- [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`) - from option 6
- [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`) <- **this event**
- depth 1: [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md)
- depth 2: [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.10.md) (`STH_envoy_events.10`)
- depth 2: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.7.md) (`STH_envoy_events.7`)
- depth 2: [Envoy Assassination Complete](https://www.stnewhorizons.org/ai/events/STH_envoy_events.8.md) (`STH_envoy_events.8`)
- depth 2: [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.9.md) (`STH_envoy_events.9`)

## Flags set by this event

`dead_envoy_walking`, `envoy_assassins`, `envoy_target_country_1`, `envoy_target_country_2`, `envoy_target_country_3`, `envoy_target_country_4`, `envoy_target_country_5`, `envoy_target_leader_1`, `envoy_target_leader_2`, `envoy_target_leader_3`, `envoy_target_leader_4`, `envoy_target_leader_5`, `recent_envoy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
