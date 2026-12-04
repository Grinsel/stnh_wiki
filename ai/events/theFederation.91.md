# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.91`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.91](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.91)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.91.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s diplomats have worked tirelessly to lay the groundwork for the accession of new members to Federation.

The following governments have met the high criteria required to be offered the commencement of formal accession negotiations.

## Description variant 2 of 2

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s diplomats have worked tirelessly to lay the groundwork for the accession of new members to Union.

The following governments have met the high criteria required to be offered the commencement of formal accession negotiations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"federationAccessionCandidate"* is set
  - Remove country flag *"federationAccessionCandidate"*
- **Pick a random country:**
  - **Where:**
    - Valid Federation Candidate: **yes**
    - **None of these:**
      - Is the same as ROOT
  - Remember this as target *"candidate1"*
- **Pick a random country:**
  - **Where:**
    - Valid Federation Candidate: **yes**
    - **None of these:**
      - Is Country: Event Target:Candidate1
      - Is the same as ROOT
  - Remember this as target *"candidate2"*
- **Pick a random country:**
  - **Where:**
    - Valid Federation Candidate: **yes**
    - **None of these:**
      - Is Country: Event Target:Candidate1
      - Is Country: Event Target:Candidate2
      - Is the same as ROOT
  - Remember this as target *"candidate3"*
- **Pick a random country:**
  - **Where:**
    - Valid Federation Candidate: **yes**
    - **None of these:**
      - Is Country: Event Target:Candidate1
      - Is Country: Event Target:Candidate2
      - Is Country: Event Target:Candidate3
      - Is the same as ROOT
  - Remember this as target *"candidate4"*
- **Random Subject:**
  - **Where:**
    - Is Ufp Member World: **no**
    - Is Agency Country: **no**
    - **None of these:**
      - Is Country: Event Target:Candidate1
      - Is Country: Event Target:Candidate2
      - Is Country: Event Target:Candidate3
      - Is Country: Event Target:Candidate4
      - Is the same as ROOT
  - Remember this as target *"candidate5"*

## Options (7)

1. Begin negotiations with the \[candidate1.GetName\].
2. Begin negotiations with the \[candidate2.GetName\].
3. Begin negotiations with the \[candidate3.GetName\].
4. Begin negotiations with the \[candidate4.GetName\].
5. Begin negotiations with the \[candidate5.GetName\].
6. Refresh list.
7. Back.

## Option 1 of 7: Begin negotiations with the \[candidate1.GetName\].

Button text key: `theFederation.91.a`

**Tooltip:** *Major Empires, as listed on game start screen, can now only be integrated into the UFP if the Federation is relatively more powerful than the empire it is trying to recruit.* (key `theFederation.91.a.tooltip`)

### Requires

The option can only be picked if:

- Target "candidate1" exists
- **Target "candidate1":**
  - Valid Federation Candidate: **yes**
  - **Not all of these:**
    - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set
    - **If the following is true:**
      - **Any one of:**
        - **All of:**
          - Is Tng Era: **no**
          - Years passed: more than 225
        - **All of:**
          - Is Tng Era: **yes**
          - Years passed: more than 100
    - **Then do:**
      - Relative power: \[{"who":"event_target:united_federation_of_planets"},{"category":"all"},{"value":{"\>=":"inferior"}}\]

### Shows if

The option is only shown if:

- Target "candidate1" exists
- **Target "candidate1":**
  - Valid Federation Candidate: **yes**

### Effects

- ***Behind the scenes:***
  - **Target "candidate1":**
    - Set country flag *"federationAccessionCandidate"*
  - Trigger event [theFederation.92](https://www.stnewhorizons.org/ai/events/theFederation.92.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.92.md) (`theFederation.92`)

### Flags set

`federationAccessionCandidate`

## Option 2 of 7: Begin negotiations with the \[candidate2.GetName\].

Button text key: `theFederation.91.b`

**Tooltip:** *Major Empires, as listed on game start screen, can now only be integrated into the UFP if the Federation is relatively more powerful than the empire it is trying to recruit.* (key `theFederation.91.a.tooltip`)

### Requires

The option can only be picked if:

- Target "candidate2" exists
- **Target "candidate2":**
  - Valid Federation Candidate: **yes**
  - **Not all of these:**
    - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set
    - **If the following is true:**
      - **Any one of:**
        - **All of:**
          - Is Tng Era: **no**
          - Years passed: more than 225
        - **All of:**
          - Is Tng Era: **yes**
          - Years passed: more than 100
    - **Then do:**
      - Relative power: \[{"who":"event_target:united_federation_of_planets"},{"category":"all"},{"value":{"\>=":"inferior"}}\]

### Shows if

The option is only shown if:

- Target "candidate2" exists
- **Target "candidate2":**
  - Valid Federation Candidate: **yes**

### Effects

- ***Behind the scenes:***
  - **Target "candidate2":**
    - Set country flag *"federationAccessionCandidate"*
  - Trigger event [theFederation.92](https://www.stnewhorizons.org/ai/events/theFederation.92.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.92.md) (`theFederation.92`)

### Flags set

`federationAccessionCandidate`

## Option 3 of 7: Begin negotiations with the \[candidate3.GetName\].

Button text key: `theFederation.91.c`

**Tooltip:** *Major Empires, as listed on game start screen, can now only be integrated into the UFP if the Federation is relatively more powerful than the empire it is trying to recruit.* (key `theFederation.91.a.tooltip`)

### Requires

The option can only be picked if:

- Target "candidate3" exists
- **Target "candidate3":**
  - Valid Federation Candidate: **yes**
  - **Not all of these:**
    - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set
    - **If the following is true:**
      - **Any one of:**
        - **All of:**
          - Is Tng Era: **no**
          - Years passed: more than 225
        - **All of:**
          - Is Tng Era: **yes**
          - Years passed: more than 100
    - **Then do:**
      - Relative power: \[{"who":"event_target:united_federation_of_planets"},{"category":"all"},{"value":{"\>=":"inferior"}}\]

### Shows if

The option is only shown if:

- Target "candidate3" exists
- **Target "candidate3":**
  - Valid Federation Candidate: **yes**

### Effects

- ***Behind the scenes:***
  - **Target "candidate3":**
    - Set country flag *"federationAccessionCandidate"*
  - Trigger event [theFederation.92](https://www.stnewhorizons.org/ai/events/theFederation.92.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.92.md) (`theFederation.92`)

### Flags set

`federationAccessionCandidate`

## Option 4 of 7: Begin negotiations with the \[candidate4.GetName\].

Button text key: `theFederation.91.d`

**Tooltip:** *Major Empires, as listed on game start screen, can now only be integrated into the UFP if the Federation is relatively more powerful than the empire it is trying to recruit.* (key `theFederation.91.a.tooltip`)

### Requires

The option can only be picked if:

- Target "candidate4" exists
- **Target "candidate4":**
  - Valid Federation Candidate: **yes**
  - **Not all of these:**
    - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set
    - **If the following is true:**
      - **Any one of:**
        - **All of:**
          - Is Tng Era: **no**
          - Years passed: more than 225
        - **All of:**
          - Is Tng Era: **yes**
          - Years passed: more than 100
    - **Then do:**
      - Relative power: \[{"who":"event_target:united_federation_of_planets"},{"category":"all"},{"value":{"\>=":"inferior"}}\]

### Shows if

The option is only shown if:

- Target "candidate4" exists
- **Target "candidate4":**
  - Valid Federation Candidate: **yes**

### Effects

- ***Behind the scenes:***
  - **Target "candidate4":**
    - Set country flag *"federationAccessionCandidate"*
  - Trigger event [theFederation.92](https://www.stnewhorizons.org/ai/events/theFederation.92.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.92.md) (`theFederation.92`)

### Flags set

`federationAccessionCandidate`

## Option 5 of 7: Begin negotiations with the \[candidate5.GetName\].

Button text key: `theFederation.91.f`

**Tooltip:** *Major Empires, as listed on game start screen, can now only be integrated into the UFP if the Federation is relatively more powerful than the empire it is trying to recruit.* (key `theFederation.91.a.tooltip`)

### Requires

The option can only be picked if:

- Target "candidate5" exists

### Shows if

The option is only shown if:

- Target "candidate5" exists

### Effects

- ***Behind the scenes:***
  - **Target "candidate5":**
    - Set country flag *"federationAccessionCandidate"*
  - Trigger event [theFederation.92](https://www.stnewhorizons.org/ai/events/theFederation.92.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.92.md) (`theFederation.92`)

### Flags set

`federationAccessionCandidate`

## Option 6 of 7: Refresh list.

Button text key: `STH_klingon_mechanics.1020.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.91](https://www.stnewhorizons.org/ai/events/theFederation.91.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.91.md) (`theFederation.91`)

## Option 7 of 7: Back.

Button text key: `theFederation.91.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10000)** if
  - **Not:** Target "candidate1" exists

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Triggered By (3)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 2 "Begin accession talks with potential member worlds."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.91.md) (`theFederation.91`) - via option 6 "Refresh list."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.92.md) (`theFederation.92`) - via option 4 "Back."

## Triggers (3)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 7
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.91.md) (`theFederation.91`) - from option 6
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.92.md) (`theFederation.92`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.91.md) (`theFederation.91`) <- **this event**

## Flags set by this event

`federationAccessionCandidate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
