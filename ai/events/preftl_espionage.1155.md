# The Great Pyramid

- **Type:** Event
- **ID:** `preftl_espionage.1155`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1155](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1155)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** The Great Pyramid (text key `observation.3135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:great_pyramid_planet`
- **Picture:** `GFX_evt_enlightenment_failure` ([image](https://www.stnewhorizons.org/pictures/enlightenment_failure.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Depending on:**
  - Trigger: Has Country Flag
  - **Great Pyramid Covert:**
    - An anonymous report has emerged which casts a sorry light on our covert infiltration of \[great_pyramid_planet.GetName\]. Rather than conducting themselves discreetly, some of the science team has instead embarked upon a flagrant and disruptive personal project.
  - **Great Pyramid Aggressive:**
    - The science team poised in orbit of \[great_pyramid_planet.GetName\] had not reported any major findings lately... That is, until a clearly intoxicated observer sent a priority update to headquarters. According to this report: some time ago, a team descended to the \[great_pyramid_planet.GetPlanetHabitat\]'s surface intent on convincing the locals to worship their project lead as a kind of deity. Not only did they succeed, but the locals have since constructed a holy monument in dedication to this scientist. This vast, pyramidal structure now proudly attracts devoted pilgrims with splendid offerings from far and wide.
  - **Great Pyramid Enlighten:**
    - An anonymous whistle-blower is concerned about our influence on \[great_pyramid_planet.GetName\]. It seems the team tasked with enlightening the inhabitants of this \[great_pyramid_planet.GetPlanetHabitat\] has taken it upon themselves to 'toy with the locals'. According to this report: some time ago, a team descended to the \[great_pyramid_planet.GetPlanetHabitat\]'s surface intent on convincing the locals to worship their project lead as a kind of deity. Not only did they succeed, but the locals have since constructed a holy monument in dedication to this scientist. This vast, pyramidal structure now proudly attracts devoted pilgrims with splendid offerings from far and wide.
  - **Great Pyramid Passive:**
    - The science team observing \[great_pyramid_planet.GetName\] had not reported anything substantial in a while... That is, until a young scientist stationed on the orbital facility filed a formal allegation of gross misconduct. According to this report: some time ago, a team descended to the \[great_pyramid_planet.GetPlanetHabitat\]'s surface intent on convincing the locals to worship their project lead as a kind of deity. Not only did they succeed, but the locals have since constructed a holy monument in dedication to this scientist. This vast, pyramidal structure now proudly attracts devoted pilgrims with splendid offerings from far and wide.
  - **Fail text:**
    - The science team observing \[great_pyramid_planet.GetName\] had not reported anything substantial in a while... That is, until a young scientist stationed on the orbital facility filed a formal allegation of gross misconduct. According to this report: some time ago, a team descended to the \[great_pyramid_planet.GetPlanetHabitat\]'s surface intent on convincing the locals to worship their project lead as a kind of deity. Not only did they succeed, but the locals have since constructed a holy monument in dedication to this scientist. This vast, pyramidal structure now proudly attracts devoted pilgrims with splendid offerings from far and wide.

## Trigger Conditions

The event can only fire if:

- Target "great pyramid spynetwork" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has policy: *"interference_subtle"* OR Has policy: *"interference_active"*
  - **Target "great pyramid spynetwork":**
    - Is Running Espionage Operation: **yes**
    - **Any Espionage Operation:**
      - Has Espionage Type: Infiltrate Government OR Has Espionage Type: Indoctrinate Society
- **Then do:**
  - Set country flag *"great_pyramid_covert"*
- **Otherwise, if:**
  - Has policy: *"interference_subtle"* OR Has policy: *"interference_active"*
  - **Target "great pyramid spynetwork":**
    - Is Running Espionage Operation: **yes**
    - **Any Espionage Operation:**
      - Has Espionage Type: Plant Advanced Knowledge
- **Then do:**
  - Set country flag *"great_pyramid_enlighten"*
- **Otherwise, if:**
  - Has policy: *"interference_aggressive"*
- **Then do:**
  - Set country flag *"great_pyramid_aggressive"*
- **Otherwise:**
  - Set country flag *"great_pyramid_passive"*

## Options (3)

1. That's certainly one way to make history!
2. Erase all our traces and keep working.
3. Let us hope they forget all about it?

## Option 1 of 3: That's certainly one way to make history!

Button text key: `observation.3135.b`

**Tooltip:** *The civilization on \[great_pyramid_planet.GetName\] is pushed into the next age.* (key `observation.3135.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 0.5`
        - **Target "great pyramid country":**
          - Is Materialist
      - Trigger event [preftl_espionage.1160](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) after 60 days
    - **50:**
  - **Target "great pyramid country":**
    - Advance Pre Ftl Tech: **yes**

### Triggers events

- [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) (`preftl_espionage.1160`)

## Option 2 of 3: Erase all our traces and keep working.

Button text key: `observation.3135.c`

### Shows if

The option is only shown if:

- Has policy: *"first_contact_attack_allowed"* OR Is not Pacifist

### Effects

- **Target "great pyramid spynetwork":**
  - -5 Add Spy Network Level
- **Target "great pyramid planet":**
  - Demolish: **Great Pyramid**
  - **Random Owned Pop Group:**
    - Kill Single Pop: **yes**

## Option 3 of 3: Let us hope they forget all about it?

Button text key: `observation.3135.d`

### Shows if

The option is only shown if:

- **Any one of:**
  - **Not:** Has policy: *"first_contact_attack_allowed"*
  - Is Pacifist

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - **Modifier:**
        - `factor = 0.5`
        - **Target "great pyramid country":**
          - Is Materialist
      - Trigger event [preftl_espionage.1160](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) after 90 days
    - **40:**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "great pyramid country":**
          - Is Materialist
      - Trigger event [preftl_espionage.1165](https://www.stnewhorizons.org/ai/events/preftl_espionage.1165.md) after 90 days

### Triggers events

- [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) (`preftl_espionage.1160`)
- [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1165.md) (`preftl_espionage.1165`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"great_pyramid_covert"*
- Remove country flag *"great_pyramid_aggressive"*
- Remove country flag *"great_pyramid_enlighten"*
- Remove country flag *"great_pyramid_passive"*

## Triggered By (1)

Events that fire this event:

- [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) (`preftl_espionage.1160`) - from option 1, option 3
- [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1165.md) (`preftl_espionage.1165`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md)
- depth 1: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1155.md) (`preftl_espionage.1155`) <- **this event**
- depth 2: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) (`preftl_espionage.1160`)
- depth 2: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1165.md) (`preftl_espionage.1165`)

## Flags set by this event

`great_pyramid_aggressive`, `great_pyramid_covert`, `great_pyramid_enlighten`, `great_pyramid_passive`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
