# The Claim to the Cradle

- **Type:** Event
- **ID:** `sth_voth_distant_origin.420`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.420](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.420)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Claim to the Cradle (text key `sth_voth_distant_origin.420.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The preparations are far enough advanced that silence itself has become a decision. The Ministry must now choose whether to warn the current keepers of Earth, continue quietly, or make the truth of the cradle a matter of public record.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_reclamation"* is set
- Country flag *"sth_voth_reclamation_arc_started"* is set
- **Not:** Country flag *"sth_voth_cradle_reclaimed"* is set
- **Not:** Country flag *"sth_voth_sent_cradle_custodianship_notice"* is set
- **Not:** Country flag *"sth_voth_reclamation_prepares_in_silence"* is set
- **Not:** Country flag *"sth_voth_public_cradle_claim"* is set
- **Not:** Country flag *"sth_voth_reclamation_ultimatum_ready"* is set

## Options (3)

1. Send a formal notice of ancestral custodianship.
2. Say nothing. Continue preparations.
3. Broadcast the truth to the quadrant.

## Option 1 of 3: Send a formal notice of ancestral custodianship.

Button text key: `sth_voth_distant_origin.420.a`

### Effects

- Find Voth Distant Origin Earth Effect: **yes**
- **If the following is true:**
  - Voth Distant Origin Voth Owns Earth: OR Voth Distant Origin Voth Controls Earth:
- **Then do:**
  - Resolve Voth Already Holds Cradle Effect: **yes**
- **Otherwise:**
  - Set country flag *"sth_voth_sent_cradle_custodianship_notice"*
  - **If the following is true:**
    - Target "sth voth distant origin earth owner" exists
    - **Not:** Is the same as Target "sth voth distant origin earth owner"
  - **Then do:**
    - **Target "sth voth distant origin earth owner":**
      - Trigger event [sth_voth_distant_origin.421](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) after 14 days
  - Trigger event [sth_voth_distant_origin.430](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) after 360 days

### Triggers events

- [The Voth Claim Earth](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) (`sth_voth_distant_origin.421`)
- [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`)

### Flags set

`sth_voth_sent_cradle_custodianship_notice`

## Option 2 of 3: Say nothing. Continue preparations.

Button text key: `sth_voth_distant_origin.420.b`

### Effects

- Find Voth Distant Origin Earth Effect: **yes**
- **If the following is true:**
  - Voth Distant Origin Voth Owns Earth: OR Voth Distant Origin Voth Controls Earth:
- **Then do:**
  - Resolve Voth Already Holds Cradle Effect: **yes**
- **Otherwise:**
  - Set country flag *"sth_voth_reclamation_prepares_in_silence"*
  - Remove modifier **"Silent Reclamation Preparations"**
  - Apply modifier **"Silent Reclamation Preparations"** for 3600 days
  - Gain Energy Credits +200, Unity +75
  - Trigger event [sth_voth_distant_origin.430](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) after 360 days

### Triggers events

- [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`)

### Flags set

`sth_voth_reclamation_prepares_in_silence`

## Option 3 of 3: Broadcast the truth to the quadrant.

Button text key: `sth_voth_distant_origin.420.c`

### Effects

- Find Voth Distant Origin Earth Effect: **yes**
- **If the following is true:**
  - Voth Distant Origin Voth Owns Earth: OR Voth Distant Origin Voth Controls Earth:
- **Then do:**
  - Resolve Voth Already Holds Cradle Effect: **yes**
- **Otherwise:**
  - Set country flag *"sth_voth_public_cradle_claim"*
  - **If the following is true:**
    - Target "sth voth distant origin earth owner" exists
    - **Not:** Is the same as Target "sth voth distant origin earth owner"
  - **Then do:**
    - **Target "sth voth distant origin earth owner":**
      - Trigger event [sth_voth_distant_origin.422](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) after 14 days
  - Trigger event [sth_voth_distant_origin.430](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) after 360 days

### Triggers events

- [The Cradle Claim Broadcast](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) (`sth_voth_distant_origin.422`)
- [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`)

### Flags set

`sth_voth_public_cradle_claim`

## Triggered By (1)

Events that fire this event:

- [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`) - via option 1 "Expand the Sacred Armada.", option 2 "Prepare occupation doctrine.", option 3 "Exploit the uncertainty."

## Triggers (3)

Events this event fires:

- [The Voth Claim Earth](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) (`sth_voth_distant_origin.421`) - from option 1
- [The Cradle Claim Broadcast](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) (`sth_voth_distant_origin.422`) - from option 3
- [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`)
- depth 1: [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`)
- depth 2: [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`) <- **this event**
- depth 3: [The Voth Claim Earth](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) (`sth_voth_distant_origin.421`)
- depth 3: [The Cradle Claim Broadcast](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) (`sth_voth_distant_origin.422`)
- depth 3: [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`)
- depth 4: [The Ultimatum to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) (`sth_voth_distant_origin.500`)

## Flags set by this event

`sth_voth_public_cradle_claim`, `sth_voth_reclamation_prepares_in_silence`, `sth_voth_sent_cradle_custodianship_notice`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
