# Et in Arcadia Ego

- **Type:** Event
- **ID:** `STH_synthetics.40`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.40](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Et in Arcadia Ego (text key `STH_synthetics.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `event_target:coppelius_planet`
- **Picture:** `sth_GFX_evt_coppeliusBattle` ([image](https://www.stnewhorizons.org/pictures/coppeliusBattle.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[la_sirena_crew_leader.GetName\], a new portal is opening but there are no vessels merging from it, but we can pick up small traces of debris, it looks like whoever picked up our call for backup was ambushed by the Zhat Vash forces. It looks like we are on our own.

**Condition** (this text is used if):

- Country flag *"la_sirena_outcome_worst"* is set
- Country flag *"la_sirena_crew_backup"* is set

## Description variant 2 of 4

Our backup has arrived in the form of a small number of ships from our fleet, it appears command heard our call for assistance and has dispatched ships to aid the Coppelius Council and us in the upcoming battle. Let us hope it is enough.

**Condition** (this text is used if):

- Country flag *"la_sirena_outcome_bad"* is set
- Country flag *"la_sirena_crew_backup"* is set

## Description variant 3 of 4

Our backup has arrived in the form of a good number of ships from our fleet, it appears command heard our call for assistance and has dispatched ships to aid the Coppelius Council and us in the upcoming battle.

**Condition** (this text is used if):

- Country flag *"la_sirena_outcome_good"* is set
- Country flag *"la_sirena_crew_backup"* is set

## Description variant 4 of 4

Our backup has arrived in the form of a strong contingent of ships from our fleet, it appears command heard our call for assistance and has dispatched ships to aid the Coppelius Council and us in the upcoming battle.

**Condition** (this text is used if):

- Country flag *"la_sirena_outcome_best"* is set
- Country flag *"la_sirena_crew_backup"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"la_sirena_outcome_worst"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_synthetics.46](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) after 4 days
    - **70:**
      - Trigger event [STH_synthetics.47](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) after 4 days
- **If the following is true:**
  - Country flag *"la_sirena_outcome_bad"* is set
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 2
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_synthetics.46](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) after 4 days
    - **50:**
      - Trigger event [STH_synthetics.47](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) after 4 days
- **If the following is true:**
  - Country flag *"la_sirena_outcome_good"* is set
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 5
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_synthetics.46](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) after 4 days
    - **20:**
      - Trigger event [STH_synthetics.47](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) after 4 days
- **If the following is true:**
  - Country flag *"la_sirena_outcome_best"* is set
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 5
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
      - **None of these:**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
        - Fleet flag *"deep_space_09"* is set
    - Set Location: Event Target:Coppelius Planet
  - **Randomly choose one of:**
    - **95:**
      - Trigger event [STH_synthetics.46](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) after 4 days
    - **5:**
      - Trigger event [STH_synthetics.47](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) after 4 days

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Target "romulan star empire":**
  - Trigger event [STH_synthetics.41](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) after 3 days

### Triggers events

- [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`)

## Triggered By (2)

Events that fire this event:

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`) - via its own effects (not a specific option)
- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.39.md) (`STH_synthetics.39`) - via option 3 "We will not turn away from you.", option 4 "Once the Zhat Vash are handled, we will return to your threats.", option 5 "We will not turn away from you.", option 6 "Once the Zhat Vash are handled, we will return to address those threats."

## Triggers (3)

Events this event fires:

- [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`) - from option 1
- [Fenris Rangers to the rescue](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) (`STH_synthetics.46`) - from the event's own effects (not a specific option)
- [\[synthetics_fenris_exile.GetName\] has arrived to help](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) (`STH_synthetics.47`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)
- depth 9: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`)
- depth 10: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)
- depth 11: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`)
- depth 12: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
