# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_operation.1902`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1902](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1902)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description

Sometimes a leader arises with the capacity to shape the destiny of their entire people, to forge enduring alliances between old foes. Or a scientist emerges with an instinct for discovery, pushing forward the boundaries of knowledge for the betterment of their people.

And sometimes these visionaries are not \[Root.GetSpeciesAdj\].

Using a variety of methods, our intelligence assets are able to set in place events that should result in the early demise of our enemies' best and brightest.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"assassinate_target1"* is set
  - Set country flag *"leaderKillCandidate@Root"*
  - Remember this as target *"leaderKillCandidatePrior"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"leaderKillCandidate@Root"* is set
  - Set country flag *"leaderKillCandidateTemp"*
- **For every country:**
  - **Where:**
    - Country flag *"leaderKillCandidate@Root"* is set
  - Remove country flag *"leaderKillCandidate@Root"*
  - Remove country flag *"assassinate_target1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"leaderKillCandidateTemp"* is set
  - Remove country flag *"leaderKillCandidateTemp"*
  - Set country flag *"leaderKillCandidate@Root"*

## Options (1)

1. Target the \[leaderKillCandidatePrior.GetName\].

## Option 1 of 1: Target the \[leaderKillCandidatePrior.GetName\].

Button text key: `STH_espionage_mechanic.9.g`

### Requires

The option can only be picked if:

- Target "leaderKillCandidatePrior" exists

### Shows if

The option is only shown if:

- Target "leaderKillCandidatePrior" exists

### Effects

- ***Behind the scenes:***
  - **Target "leaderKillCandidatePrior":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.10](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)

### Flags set

`leaderKillCandidate@Root`

## Triggers (1)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`) <- **this event**
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.24.md) (`STH_espionage_mechanic.24`)
- depth 2: [Assassination Attempt Prevented](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.26.md) (`STH_espionage_mechanic.26`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.25.md) (`STH_espionage_mechanic.25`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.27.md) (`STH_espionage_mechanic.27`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_admonition.1002.md) (`STH_admonition.1002`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.30.md) (`STH_espionage_mechanic.30`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.50.md) (`STH_espionage_mechanic.50`)
- depth 4: [Tal Shiar Recruitment Candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1003.md) (`STH_admonition.1003`)
- depth 4: [Zhat Vash recruitment candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1006.md) (`STH_admonition.1006`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.52.md) (`STH_espionage_mechanic.52`)
- depth 5: [Agent successfully recruited](https://www.stnewhorizons.org/ai/events/STH_admonition.1004.md) (`STH_admonition.1004`)
- depth 5: [Agent recruitment failed](https://www.stnewhorizons.org/ai/events/STH_admonition.1005.md) (`STH_admonition.1005`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md) (`STH_espionage_mechanic.7`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1702.md) (`STH_operation.1702`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`)
- depth 6: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.12.md) (`STH_espionage_mechanic.12`)
- depth 6: [Diplomatic Incident Avoided](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) (`STH_espionage_mechanic.14`)
- depth 6: [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1701.md) (`STH_operation.1701`)
- depth 6: [Public Infrastructure Targeted](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.16.md) (`STH_espionage_mechanic.16`)
- depth 6: [Sabotage Attempt Prevented](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.18.md) (`STH_espionage_mechanic.18`)
- depth 6: [Military Assets Sabotaged](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.20.md) (`STH_espionage_mechanic.20`)
- depth 6: [Sabotage Attempt Prevented](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.22.md) (`STH_espionage_mechanic.22`)
- depth 7: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.13.md) (`STH_espionage_mechanic.13`)
- depth 7: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.28.md) (`STH_espionage_mechanic.28`)
- depth 7: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.15.md) (`STH_espionage_mechanic.15`)
- depth 7: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.17.md) (`STH_espionage_mechanic.17`)
- depth 7: [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1803.md) (`STH_operation.1803`)
- depth 7: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.19.md) (`STH_espionage_mechanic.19`)
- depth 7: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.21.md) (`STH_espionage_mechanic.21`)
- depth 7: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.23.md) (`STH_espionage_mechanic.23`)
- depth 8: [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1802.md) (`STH_operation.1802`)
- depth 9: [Operations. Begin Mission](https://www.stnewhorizons.org/ai/events/STH_operation.1801.md) (`STH_operation.1801`)

## Flags set by this event

`leaderKillCandidate@Root`, `leaderKillCandidateTemp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
