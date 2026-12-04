# A joined Trill has died

- **Type:** Event
- **ID:** `STH_trill_mechanics.100`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.100](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** A joined Trill has died (text key `STH_trill_mechanics.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trillDeath` ([image](https://www.stnewhorizons.org/pictures/trillDeath.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The death of any leader is always a tragedy, however \[deadLeaderTemp.GetName\] was a joined trill and there is now grave concern for the symbiont they carried. The options are limited, we can attempt to return the Symbiont back to the Symbiont Pools or we can search the fleet for a suitable Trill candiate to transfer the \[symbiontLeader.GetName\] symbiont to.

**Condition** (this text is used if):

- **Target "deadLeaderTemp":**
  - Leader flag *"symbiont_host_joined"* is set

## Description variant 2 of 2

Trill Symbionts live long lives, but still the loss of their knowledge and experience is a tragic event and so is the case with the death of \[deadLeaderTemp.GetName\] symbiont. However time grows short for \[hostLeader.GetName\] who would be unable to survive without a new symbiont.

**Condition** (this text is used if):

- **Target "deadLeaderTemp":**
  - Leader flag *"trill_host_joined"* is set

## Trigger Conditions

The event can only fire if:

- The source exists
- **Not:** Country flag *"the_borg_collective"* is set
- **FROM:**
  - Leader flag *"trill_host_joined"* is set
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
  - Remove leader flag *"trill_host_joined"*
  - Remove leader flag *"symbiont_host_joined"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"joinedTo@Root.From"* is set
  - Remember this as target *"symbiontLeader"*
  - Remove leader flag *"symbiont_host_joined"*
  - **Set Timed Leader Flag:**
    - Flag: Symbiont Pending Host
    - `days = 5`
  - Remove leader flag *"joinedTo@Root.From"*

## Options (2)

1. Search for any available Trill hosts.
2. Transport the Symbiont home.

## Option 1 of 2: Search for any available Trill hosts.

Button text key: `STH_trill_mechanics.100.b`

### Shows if

The option is only shown if:

- Target "symbiontLeader" exists

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **15:**
      - **Modifier:**
        - `add = -5`
        - Has researched **Interstellar Health Organisation**
      - **Modifier:**
        - `add = -5`
        - Has researched **Long-Term Medical Holographic Program**
      - ***Behind the scenes:***
        - Trigger event [STH_trill_mechanics.103](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.103.md)
    - **85:**
      - ***Behind the scenes:***
        - **Randomly choose one of:**
          - **25:**
            - **Randomly choose one of:**
              - **25:**
                - **Create a new leader:**
                  - Name:
                  - Species: Event Target:TrillSpecies
                  - Class: Commander
                  - +1 Skill
              - **25:**
                - **Create a new leader:**
                  - Name:
                  - Species: Event Target:TrillSpecies
                  - Class: General
                  - +1 Skill
              - **25:**
                - **Create a new leader:**
                  - Name:
                  - Species: Event Target:TrillSpecies
                  - Class: Official
                  - +1 Skill
              - **25:**
                - **Create a new leader:**
                  - Name:
                  - Species: Event Target:TrillSpecies
                  - Class: Scientist
                  - +1 Skill
            - **The newly created leader:**
              - Remember this as target *"replacement_host"*
              - **Set Timed Leader Flag:**
                - Flag: Replacement Host
                - `days = 1`
            - Trigger event [STH_trill_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.105.md)
          - **75:**
            - **Modifier:**
              - `factor = 0`
              - **None of the following:**
                - **For any owned leader where:**
                  - **The species:**
                    - Species class is **Humanoid**
                  - **Not:** Has trait **Joined Trill**
            - **Pick a random owned leader:**
              - **Where:**
                - **The species:**
                  - Species class is **Humanoid**
                - **Not:** Has trait **Joined Trill**
              - Remember this as target *"replacement_host"*
              - **Set Timed Leader Flag:**
                - Flag: Replacement Host
                - `days = 1`
            - Trigger event [STH_trill_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.106.md)

### Triggers events

- [Death of a Host](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.103.md) (`STH_trill_mechanics.103`)
- [Joining Successful](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.105.md) (`STH_trill_mechanics.105`)
- [Host found within \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.106.md) (`STH_trill_mechanics.106`)

### Flags set

`replacement_host`

## Option 2 of 2: Transport the Symbiont home.

Button text key: `STH_trill_mechanics.100.c`

### Shows if

The option is only shown if:

- Target "symbiontLeader" exists

### Effects

- **Target "symbiontLeader":**
  - Remove leader flag *"symbiont_host_joined"*
  - Remove leader flag *"joinedTo@Root.From"*
  - **Set Timed Leader Flag:**
    - Flag: Symbiont Returned
    - `days = 360`

### Flags set

`symbiont_returned`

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

## Triggers (3)

Events this event fires:

- [Death of a Host](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.103.md) (`STH_trill_mechanics.103`) - from option 1
- [Joining Successful](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.105.md) (`STH_trill_mechanics.105`) - from option 1
- [Host found within \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.106.md) (`STH_trill_mechanics.106`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.100.md) (`STH_trill_mechanics.100`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.100.md) (`STH_trill_mechanics.100`) <- **this event**
- depth 1: [Death of a Host](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.103.md) (`STH_trill_mechanics.103`)
- depth 1: [Joining Successful](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.105.md) (`STH_trill_mechanics.105`)
- depth 1: [Host found within \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.106.md) (`STH_trill_mechanics.106`)

## Flags set by this event

`replacement_host`, `silentDeath`, `symbiont_pending_host`, `symbiont_returned`, `trill_death_cleanup`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
