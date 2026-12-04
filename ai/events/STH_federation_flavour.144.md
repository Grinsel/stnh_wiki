# Transfer Leaders to Starfleet

- **Type:** Event
- **ID:** `STH_federation_flavour.144`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.144](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.144)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Transfer Leaders to Starfleet (text key `STH_federation_flavour.144.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

As part of the integration process into the Federation, there is an opportunity for many of the leaders who have served \[From.GetName\] to request a transfer to Starfleet once \[From.GetName\] has completed the membership process.

## Trigger Conditions

The event can only fire if:

- **From:**
  - **Not:** Country flag *"federation_membership_leader_transfer"* is set
- **FromFrom:**
  - Has Ufp Membership Situation Stage 2: OR Has Ufp Membership Situation Stage 3:
  - **None of these:**
    - Has Situation Flag: Situation Federation Membership Event Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - Remember this as target *"accessionStateLeader"*
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10`
      - Is Hero: **yes**
    - **Modifier:**
      - `factor = 5`
      - Is Named Leader: **yes**
    - **Modifier:**
      - `factor = 3`
      - Leader Class: Official
- **FromFrom:**
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Membership Event Cooldown
    - `days = 60`
  - Set Situation Locked: **yes**
- **From:**
  - Set country flag *"federation_membership_leader_transfer"*
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
      - **Not:** Leader flag *"federation_membership_transfer_candidate"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 5`
        - Is Named Leader: **yes**
      - **Modifier:**
        - `factor = 3`
        - Has Total Skill: more than 3
    - Remember this as target *"transferLeader1"*
    - **Set Timed Leader Flag:**
      - Flag: Federation Membership Transfer Candidate
      - `days = 1`
  - **Pick a random owned leader:**
    - **Where:**
      - Leader Class: Scientist
      - **Not:** Leader flag *"federation_membership_transfer_candidate"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 5`
        - Is Named Leader: **yes**
      - **Modifier:**
        - `factor = 3`
        - Has Total Skill: more than 3
    - Remember this as target *"transferLeader2"*
    - **Set Timed Leader Flag:**
      - Flag: Federation Membership Transfer Candidate
      - `days = 1`
  - **Pick a random owned leader:**
    - **Where:**
      - Leader Class: Official
      - **Not:** Leader flag *"federation_membership_transfer_candidate"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 5`
        - Is Named Leader: **yes**
      - **Modifier:**
        - `factor = 3`
        - Has Total Skill: more than 3
    - Remember this as target *"transferLeader3"*
    - **Set Timed Leader Flag:**
      - Flag: Federation Membership Transfer Candidate
      - `days = 1`
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Leader flag *"federation_membership_transfer_candidate"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 5`
        - Is Named Leader: **yes**
      - **Modifier:**
        - `factor = 3`
        - Has Total Skill: more than 3
    - Remember this as target *"transferLeader4"*
    - **Set Timed Leader Flag:**
      - Flag: Federation Membership Transfer Candidate
      - `days = 1`
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Leader flag *"federation_membership_transfer_candidate"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 5`
        - Is Named Leader: **yes**
      - **Modifier:**
        - `factor = 3`
        - Has Total Skill: more than 3
    - Remember this as target *"transferLeader5"*
    - **Set Timed Leader Flag:**
      - Flag: Federation Membership Transfer Candidate
      - `days = 1`
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Leader flag *"federation_membership_transfer_candidate"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 5`
        - Is Named Leader: **yes**
      - **Modifier:**
        - `factor = 3`
        - Has Total Skill: more than 3
    - Remember this as target *"transferLeader6"*
    - **Set Timed Leader Flag:**
      - Flag: Federation Membership Transfer Candidate
      - `days = 1`

## Options (7)

1. \[transferLeader1.GetName\].
2. \[transferLeader2.GetName\].
3. \[transferLeader3.GetName\].
4. \[transferLeader4.GetName\].
5. \[transferLeader5.GetName\].
6. \[transferLeader6.GetName\].
7. Continue.

## Option 1 of 7: \[transferLeader1.GetName\].

Button text key: `STH_federation_flavour.144.a`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 50

### Shows if

The option is only shown if:

- Target "transferLeader1" exists

### Effects

- Small Fixed Unity Cost: **yes**
- **Target "transferLeader1":**
  - Set leader flag *"leader_joining_the_ufp"*
- *Dialog only - no gameplay effects*
- **Response text:** Leader will transfer to Starfleet.

### Flags set

`leader_joining_the_ufp`

## Option 2 of 7: \[transferLeader2.GetName\].

Button text key: `STH_federation_flavour.144.b`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 50

### Shows if

The option is only shown if:

- Target "transferLeader2" exists

### Effects

- Small Fixed Unity Cost: **yes**
- **Target "transferLeader2":**
  - Set leader flag *"leader_joining_the_ufp"*
- *Dialog only - no gameplay effects*
- **Response text:** Leader will transfer to Starfleet.

### Flags set

`leader_joining_the_ufp`

## Option 3 of 7: \[transferLeader3.GetName\].

Button text key: `STH_federation_flavour.144.c`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 50

### Shows if

The option is only shown if:

- Target "transferLeader3" exists

### Effects

- Small Fixed Unity Cost: **yes**
- **Target "transferLeader3":**
  - Set leader flag *"leader_joining_the_ufp"*
- *Dialog only - no gameplay effects*
- **Response text:** Leader will transfer to Starfleet.

### Flags set

`leader_joining_the_ufp`

## Option 4 of 7: \[transferLeader4.GetName\].

Button text key: `STH_federation_flavour.144.d`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 50

### Shows if

The option is only shown if:

- Target "transferLeader4" exists

### Effects

- Small Fixed Unity Cost: **yes**
- **Target "transferLeader4":**
  - Set leader flag *"leader_joining_the_ufp"*
- *Dialog only - no gameplay effects*
- **Response text:** Leader will transfer to Starfleet.

### Flags set

`leader_joining_the_ufp`

## Option 5 of 7: \[transferLeader5.GetName\].

Button text key: `STH_federation_flavour.144.e`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 50

### Shows if

The option is only shown if:

- Target "transferLeader5" exists

### Effects

- Small Fixed Unity Cost: **yes**
- **Target "transferLeader5":**
  - Set leader flag *"leader_joining_the_ufp"*
- *Dialog only - no gameplay effects*
- **Response text:** Leader will transfer to Starfleet.

### Flags set

`leader_joining_the_ufp`

## Option 6 of 7: \[transferLeader6.GetName\].

Button text key: `STH_federation_flavour.144.f`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 50

### Shows if

The option is only shown if:

- Target "transferLeader6" exists

### Effects

- Small Fixed Unity Cost: **yes**
- **Target "transferLeader6":**
  - Set leader flag *"leader_joining_the_ufp"*
- *Dialog only - no gameplay effects*
- **Response text:** Leader will transfer to Starfleet.

### Flags set

`leader_joining_the_ufp`

## Option 7 of 7: Continue.

Button text key: `STH_federation_flavour.144.g`

### Effects

- **FromFrom:**
  - Set Situation Locked: **no**

## Flags set by this event

`federation_membership_leader_transfer`, `federation_membership_transfer_candidate`, `leader_joining_the_ufp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
