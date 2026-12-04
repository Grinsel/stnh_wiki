# Dominion Security - Operation Success

- **Type:** Event
- **ID:** `STH_operation.1521`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1521](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1521)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Dominion Security - Operation Success (text key `STH_operation.1521.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_operation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Mission Report - We have successfully replaced \[targeted_leader.GetName\] a high ranking \[From.GetCaptainTitle\] from \[Target.GetName\] with one of our Founders from the Great Link. We now have multiple possibilities to benefit the mighty Dominion.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Dom Target Admiral

## Description variant 2 of 4

Mission Report - We have successfully replaced \[targeted_leader.GetName\] a high ranking \[From.GetCaptainTitle\] from \[Target.GetName\] with one of our Founders from the Great Link. We now have multiple possibilities to benefit the mighty Dominion.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Dom Target General

## Description variant 3 of 4

Mission Report - We have successfully replaced \[targeted_leader.GetName\] a high ranking General within the armies of \[Target.GetName\] with one of our Founders from the Great Link. We now have multiple possibilities to benefit the mighty Dominion.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Dom Target Science

## Description variant 4 of 4

Mission Report - We have successfully replaced \[targeted_leader.GetName\] the \[From.GetRulerTitle\] of \[Target.GetName\] with one of our wise Founders from the Great Link. We now have multiple possibilities to benefit the mighty Dominion.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Dom Target Ruler

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Owned Species:**
  - **Where:**
    - Has trait **Shapeshifter**
  - Remember this as target *"changeling"*
- **If the following is true:**
  - **The source:**
    - Has Espionage Operation Flag: Dom Target Admiral
- **Then do:**
  - **The source -> Target:**
    - **Pick a random owned leader:**
      - **Where:**
        - Is Hero: **no**
        - Is Stnh Commander: **yes**
        - **Not:** Leader flag *"changeling_infiltrator"* is set
      - Remember this as target *"targeted_leader"*
- **Otherwise, if:**
  - **The source:**
    - Has Espionage Operation Flag: Dom Target Science
- **Then do:**
  - **The source -> Target:**
    - **Pick a random owned leader:**
      - **Where:**
        - Is Hero: **no**
        - Is Stnh Commander: **yes**
        - **Not:** Leader flag *"changeling_infiltrator"* is set
      - Remember this as target *"targeted_leader"*
- **Otherwise, if:**
  - **The source:**
    - Has Espionage Operation Flag: Dom Target General
- **Then do:**
  - **The source -> Target:**
    - **Pick a random owned leader:**
      - **Where:**
        - Is Hero: **no**
        - Is Military Leader: **yes**
        - **Not:** Leader flag *"changeling_infiltrator"* is set
      - Remember this as target *"targeted_leader"*
- **Otherwise, if:**
  - **The source:**
    - Has Espionage Operation Flag: Dom Target Ruler
- **Then do:**
  - **The source -> Target:**
    - **Pick a random owned leader:**
      - **Where:**
        - Is the ruler
        - **Not:** Leader flag *"changeling_infiltrator"* is set
      - Remember this as target *"targeted_leader"*
- **If the following is true:**
  - Target "targeted leader" exists
- **Then do:**
  - **Target "targeted leader":**
    - **The species:**
      - Remember this as target *"replaced_species"*
    - Change Species: Event Target:Changeling
    - Change Leader Portrait: Event Target:Replaced Species
    - Set leader flag *"changeling_infiltrator_for:@Root"*
    - Set leader flag *"changeling_infiltrator"*

## Options (1)

1. Mission Complete.

## Option 1 of 1: Mission Complete.

Button text key: `STH_operation.1521.a`

### Effects

- Gain 20 intel on The source

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Espionage Operation: From
- **The source -> Spynetwork:**
  - -25 Add Spy Network Level

## Flags set by this event

`changeling_infiltrator`, `changeling_infiltrator_for:@Root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
