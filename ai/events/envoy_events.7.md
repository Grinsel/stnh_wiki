# Star-Crossed Lovers

- **Type:** Event
- **ID:** `envoy_events.7`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.7](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Star-Crossed Lovers (text key `envoy_events.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_diplomatic_visit` ([image](https://www.stnewhorizons.org/pictures/diplomatic_visit.webp))
- **Source file:** `envoy_events.txt`

## Description

It seems that, instead of performing \[event_envoy.GetHerHis\] task and representing \[Root.GetAdj\] interests, our envoy \[event_envoy.GetName\] has fallen for the charms of a \[other_species_nation.GetAdj\] diplomat. Fearing the repercussions of this transgression, the pair have eloped to the \[third_party.GetName\]: a nation whose dangerously liberal constitution permits such unions.

In doing this, \[event_envoy.GetName\] has forfeited \[event_envoy.GetHerHis\] position as our envoy. However, this loss of control over our own officials has hurt our galactic standing. We must restore our reputation by apprehending the miscreant!

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Is Xenophobe
- **Not:** Has valid civic: **Fanatic Purifiers**
- **Not:** Country flag *"recent_envoy_event"* is set
- **For any envoy where:**
  - **None of the following:**
    - **Has Envoy Task:**
      - Task: None
  - **Any one of:**
    - **All of:**
      - **Any one of:**
        - **Has Envoy Task:**
          - Task: Harm Relations
        - **Has Envoy Task:**
          - Task: Improve Relations
      - **Envoy Location Country:**
        - Is not a Gestalt Consciousness
        - **Not:** Is the same species as The previous scope
        - **Not:** Is the same species as The root scope
        - **For any relation where:**
          - Is Xenophile
          - Has communications with The root scope
          - Is at peace
          - **Not:** Country flag *"recent_envoy_event"* is set
          - Has policy: *"refugees_allowed"*
    - **All of:**
      - **Has Envoy Task:**
        - Task: In Federation
      - **The root scope -> The federation:**
        - **For any member where:**
          - Is not a Gestalt Consciousness
          - **Not:** Is the same species as The root scope
          - **Not:** Is the same species as Two scopes back
          - **For any relation where:**
            - Is Xenophile
            - Has communications with The root scope
            - Is at peace
            - **Not:** Country flag *"recent_envoy_event"* is set
            - Has policy: *"refugees_allowed"*
    - **All of:**
      - **Has Envoy Task:**
        - Task: Galactic Community
      - **For any country where:**
        - Is not a Gestalt Consciousness
        - Is a Galactic Community member
        - **Not:** Is the same species as The root scope
        - **Not:** Is the same species as The previous scope
        - **For any relation where:**
          - Is Xenophile
          - Has communications with The root scope
          - Is at peace
          - **Not:** Country flag *"recent_envoy_event"* is set
          - Has policy: *"refugees_allowed"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_envoy_event"* (5400 days)
- **Pick a random envoy:**
  - **Where:**
    - **None of the following:**
      - **Has Envoy Task:**
        - Task: None
    - **Any one of:**
      - **All of:**
        - **Any one of:**
          - **Has Envoy Task:**
            - Task: Harm Relations
          - **Has Envoy Task:**
            - Task: Improve Relations
        - **Envoy Location Country:**
          - Is not a Gestalt Consciousness
          - **Not:** Is the same species as The previous scope
          - **Not:** Is the same species as The root scope
          - **For any relation where:**
            - Is Xenophile
            - Has communications with The root scope
            - Is at peace
            - **Not:** Country flag *"recent_envoy_event"* is set
            - Has policy: *"refugees_allowed"*
      - **All of:**
        - **Has Envoy Task:**
          - Task: In Federation
        - **The root scope -> The federation:**
          - **For any member where:**
            - Is not a Gestalt Consciousness
            - **Not:** Is the same species as The root scope
            - **Not:** Is the same species as Two scopes back
            - **For any relation where:**
              - Is Xenophile
              - Has communications with The root scope
              - Is at peace
              - **Not:** Country flag *"recent_envoy_event"* is set
              - Has policy: *"refugees_allowed"*
      - **All of:**
        - **Has Envoy Task:**
          - Task: Galactic Community
        - **For any country where:**
          - Is not a Gestalt Consciousness
          - Is a Galactic Community member
          - **Not:** Is the same species as The root scope
          - **Not:** Is the same species as The previous scope
          - **For any relation where:**
            - Is Xenophile
            - Has communications with The root scope
            - Is at peace
            - **Not:** Country flag *"recent_envoy_event"* is set
            - Has policy: *"refugees_allowed"*
  - Remember this as target *"event_envoy"*
  - **If the following is true:**
    - **Any one of:**
      - **Has Envoy Task:**
        - Task: Harm Relations
      - **Has Envoy Task:**
        - Task: Improve Relations
    - **Envoy Location Country:**
      - Is not a Gestalt Consciousness
      - **Not:** Is the same species as The previous scope
      - **Not:** Is the same species as The root scope
      - **For any relation where:**
        - Is Xenophile
        - Has communications with The root scope
        - Is at peace
        - **Not:** Country flag *"recent_envoy_event"* is set
        - Has policy: *"refugees_allowed"*
  - **Then do:**
    - **Envoy Location Country:**
      - Remember this as target *"other_species_nation"*
  - **Otherwise, if:**
    - **Has Envoy Task:**
      - Task: In Federation
    - **The root scope -> The federation:**
      - **For any member where:**
        - Is not a Gestalt Consciousness
        - **Not:** Is the same species as The root scope
        - **Not:** Is the same species as Two scopes back
        - **For any relation where:**
          - Is Xenophile
          - Has communications with The root scope
          - Is at peace
          - **Not:** Country flag *"recent_envoy_event"* is set
          - Has policy: *"refugees_allowed"*
  - **Then do:**
    - **The root scope -> The federation:**
      - **Random Member:**
        - **Where:**
          - Is not a Gestalt Consciousness
          - **Not:** Is the same species as The root scope
          - **Not:** Is the same species as Two scopes back
          - **For any relation where:**
            - Is Xenophile
            - Has communications with The root scope
            - Is at peace
            - **Not:** Country flag *"recent_envoy_event"* is set
            - Has policy: *"refugees_allowed"*
        - Remember this as target *"other_species_nation"*
  - **Otherwise:**
    - **Pick a random country:**
      - **Where:**
        - Is not a Gestalt Consciousness
        - Is a Galactic Community member
        - **Not:** Is the same species as The root scope
        - **Not:** Is the same species as The previous scope
        - **For any relation where:**
          - Is Xenophile
          - Has communications with The root scope
          - Is at peace
          - **Not:** Country flag *"recent_envoy_event"* is set
          - Has policy: *"refugees_allowed"*
      - Remember this as target *"other_species_nation"*
  - Exile leader as: star_crossed_lover_envoy
- **Target "other species nation":**
  - **Random Relation:**
    - **Where:**
      - Is Xenophile
      - Has communications with The root scope
      - Is at peace
      - **Not:** Country flag *"recent_envoy_event"* is set
    - Remember this as target *"third_party"*
- **Set Espionage Diplo Incident Success Flag:**
  - FLAG: Eloping Envoy

## Options (3)

1. The \[third_party.GetSpeciesNamePlural\] owe us their help.
2. Approach them and appeal to reason.
3. Let it be; the affair will be forgotten soon enough.

## Option 1 of 3: The \[third_party.GetSpeciesNamePlural\] owe us their help.

Button text key: `envoy_events.7.A`

### Shows if

The option is only shown if:

- **Num Favors:**
  - **Target:** event_target:third_party
  - Value: at least 2

### Effects

- **Remove Favors:**
  - **Target:** event_target:third_party
  - `value = 2`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Less likely (x0.5)** if
  - **Target "third party":**
    - Relative power: \[{"who":"root"},{"value":{"\>=":"superior"}}\]
- **Less likely (x0.5)** if
  - **Target "third party":**
    - Relative power: \[{"who":"root"},{"value":"overwhelming"}\]
- **More likely (x2)** if
  - **Target "third party":**
    - Relative power: \[{"who":"root"},{"value":"pathetic"}\]

## Option 2 of 3: Approach them and appeal to reason.

Button text key: `envoy_events.7.B`

**Tooltip:** *If the \[third_party.GetName\] accepts, we will owe them 2 Favors.* (key `envoy_events.7.B.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Target "third party":**
    - Trigger event [envoy_events.8](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) after 15 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if
  - **Target "third party":**
    - **Opinion Level:**
      - Who: Root
      - Level: at most poor
- **More likely (x2)** if
  - **Target "third party":**
    - **Opinion Level:**
      - Who: Root
      - Level: at least good

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) (`envoy_events.8`)

## Option 3 of 3: Let it be; the affair will be forgotten soon enough.

Button text key: `envoy_events.7.D`

### Effects

- Apply modifier **"Diplomatic Corps Ridiculed"** for 3600 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.5`

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) (`envoy_events.8`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`) <- **this event**
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) (`envoy_events.8`)
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.10.md) (`envoy_events.10`)
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.9.md) (`envoy_events.9`)
- depth 3: [\[From.GetAdj\] Special Ops Mission](https://www.stnewhorizons.org/ai/events/envoy_events.11.md) (`envoy_events.11`)
- depth 3: [\[From.GetAdj\] Special Ops Mission Thwarted](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) (`envoy_events.13`)
- depth 4: [Special Ops Mission Successful](https://www.stnewhorizons.org/ai/events/envoy_events.12.md) (`envoy_events.12`)
- depth 4: [Special Ops Mission Unsuccessful](https://www.stnewhorizons.org/ai/events/envoy_events.14.md) (`envoy_events.14`)

## Flags set by this event

`recent_envoy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
