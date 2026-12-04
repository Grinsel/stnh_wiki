# A joined Trill has died

- **Type:** Event
- **ID:** `STH_trill_mechanics.110`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.110](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** A joined Trill has died (text key `STH_trill_mechanics.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trillDeath` ([image](https://www.stnewhorizons.org/pictures/trillDeath.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

Trill Symbionts live long lives, but still the loss of their knowledge and experience is a tragic event and so is the case with the death of \[deadLeaderTemp.GetName\] symbiont. However time grows short for \[hostLeader.GetName\] who would be unable to survive without a new symbiont.

## Trigger Conditions

The event can only fire if:

- The source exists
- **Not:** Country flag *"the_borg_collective"* is set
- **FROM:**
  - Leader flag *"symbiont_host_joined"* is set
  - Is Species: Symbiotic
  - **Not:** Leader flag *"trill_death_cleanup"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Clone a leader:**
  - **Target:** from
  - **Effect:**
    - Remember this as target *"deadLeaderTemp"*
    - Recruitable: **no**
    - Set leader flag *"trill_death_cleanup"*
- **Target "deadLeaderTemp":**
  - Recruitable: **no**
  - Set leader flag *"silentDeath"*
  - Remove leader flag *"symbiont_host_joined"*
  - Remove leader flag *"trill_host_joined"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"joinedTo@Prev"* is set
  - Remember this as target *"hostLeader"*
- **Pick a random owned leader:**
  - **Where:**
    - **Not:** Leader flag *"symbiont_host_joined"* is set
  - Remember this as target *"newSymbiontLeader"*

## Options (2)

1. Search for a new symbiont.
2. Allow \[deadLeaderTemp.GetName\] to pass peacefully.

## Option 1 of 2: Search for a new symbiont.

Button text key: `STH_trill_mechanics.100.a`

### Shows if

The option is only shown if:

- Target "hostLeader" exists
- Target "newSymbiontLeader" exists

### Effects

- **Randomly choose one of:**
  - **25:**
    - **Modifier:**
      - `add = -5`
      - Has researched **Interstellar Health Organisation**
    - **Modifier:**
      - `add = -5`
      - Has researched **Long-Term Medical Holographic Program**
    - ***Behind the scenes:***
      - Trigger event [STH_trill_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.101.md)
  - **75:**
    - ***Behind the scenes:***
      - Trigger event [STH_trill_mechanics.102](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.102.md)

### Triggers events

- [Emergency Joining a Success](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.101.md) (`STH_trill_mechanics.101`)
- [Death of a Symbiont](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.102.md) (`STH_trill_mechanics.102`)

## Option 2 of 2: Allow \[deadLeaderTemp.GetName\] to pass peacefully.

Button text key: `STH_trill_mechanics.100.d`

### Shows if

The option is only shown if:

- Target "hostLeader" exists

### Effects

- **Target "hostLeader":**
  - Set leader flag *"trill_death_cleanup"*
  - **Kill leader:**
    - Show Notification: **no**

### Flags set

`trill_death_cleanup`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "deadLeaderTemp":**
    - Set leader flag *"trill_death_cleanup"*
    - **Kill leader:**
      - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (2)

Events this event fires:

- [Emergency Joining a Success](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.101.md) (`STH_trill_mechanics.101`) - from option 1
- [Death of a Symbiont](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.102.md) (`STH_trill_mechanics.102`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.110.md) (`STH_trill_mechanics.110`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.110.md) (`STH_trill_mechanics.110`) <- **this event**
- depth 1: [Emergency Joining a Success](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.101.md) (`STH_trill_mechanics.101`)
- depth 1: [Death of a Symbiont](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.102.md) (`STH_trill_mechanics.102`)

## Flags set by this event

`silentDeath`, `trill_death_cleanup`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
