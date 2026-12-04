# A Contribution to Galactic Comedy

- **Type:** Event
- **ID:** `envoy_events.3`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.3](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** A Contribution to Galactic Comedy (text key `envoy_events.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_galactic_community` ([image](https://www.stnewhorizons.org/pictures/galactic_community.webp))
- **Source file:** `envoy_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[event_envoy.GetName\], our emissary representing our interests in the Galactic Community, has committed a major faux pas, mistaking the \[council_country.GetAdj\] delegate for a \[pathetic_country.GetSpeciesName\]. Unfortunately, the incriminating remarks were witnessed by many onlookers, who duly showered \[event_envoy.GetName\] with ridicule. Many now cast aspersions on the competence of our diplomatic corps, although our contribution to galactic comedy cannot be doubted.

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

\[event_envoy.GetName\], our emissary representing our interests in the Galactic Community, has committed a major faux pas, mistaking the \[council_country.GetAdj\] delegate for a \[pathetic_country.GetSpeciesName\]. Unfortunately, the incriminating remarks were witnessed by many onlookers, who duly showered \[event_envoy.GetName\] with ridicule. Many now cast aspersions on the competence of our diplomatic thought routines, although our contribution to galactic comedy cannot be doubted.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Description variant 3 of 3

\[event_envoy.GetName\], our emissary representing our interests in the Galactic Community, has committed a major faux pas, mistaking the \[council_country.GetAdj\] delegate for a \[pathetic_country.GetSpeciesName\]. Unfortunately, the incriminating remarks were witnessed by many onlookers, who duly showered \[event_envoy.GetName\] with ridicule. Many now cast aspersions on the competence of our diplomatic systems, although our contribution to galactic comedy cannot be doubted.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Is not an Assimilator
- Is Infester: **no**
- **Not:** Country flag *"recent_envoy_event"* is set
- Is a Galactic Community member
- **For any country where:**
  - Is Part Of Galactic Council: **yes**
  - **Not:** Is the same species as The root scope
  - **Not:** Is In Federation With: Root
  - **Not:** Has Defensive Pact: Root
  - **Not:** Is Overlord To: Root
- **For any country where:**
  - Is a Galactic Community member
  - Is Part Of Galactic Council: **no**
  - Relative power: \[{"who":"root"},{"value":{"\<":"equivalent"}}\]
  - **Not:** Is the same species as The root scope
  - **Not:** Is In Federation With: Root
  - **Not:** Has Defensive Pact: Root
  - **Not:** Has Overlord: Root
- **For any envoy where:**
  - Leader Age: fewer than 50
  - Has Envoy Cooldown: **yes**
  - **Has Envoy Task:**
    - Task: Galactic Community

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_envoy_event"* (5400 days)
- **Pick a random country:**
  - **Where:**
    - Is Part Of Galactic Council: **yes**
    - **Not:** Is the same species as The root scope
    - **Not:** Is In Federation With: Root
    - **Not:** Has Defensive Pact: Root
    - **Not:** Is Overlord To: Root
  - Remember this as target *"council_country"*
- **Pick a random country:**
  - **Where:**
    - Is a Galactic Community member
    - Is Part Of Galactic Council: **no**
    - Relative power: \[{"who":"root"},{"value":{"\<":"equivalent"}}\]
    - **Not:** Is the same species as The root scope
    - **Not:** Is In Federation With: Root
    - **Not:** Has Defensive Pact: Root
    - **Not:** Has Overlord: Root
  - Remember this as target *"pathetic_country"*
- **Pick a random envoy:**
  - **Where:**
    - Leader Age: fewer than 50
    - **Has Envoy Task:**
      - Task: Galactic Community
  - Remember this as target *"event_envoy"*
  - Set leader flag *"silly_envoy"*

## Options (2)

1. Let them laugh while they may.
2. Recall \[event_envoy.GetHerHim\] to \[Root.Capital.GetName\] for retraining.

## Option 1 of 2: Let them laugh while they may.

Button text: Let them laugh while they may. (key `envoy_events.3.A`)

This button text is used if:

- Is Militarist OR Is Xenophobe OR Is Authoritarian OR Is a Gestalt Consciousness
- Is not Pacifist

### Effects

- Apply modifier **"Diplomatic Corps Ridiculed"** for 3600 days

## Option 2 of 2: Recall \[event_envoy.GetHerHim\] to \[Root.Capital.GetName\] for retraining.

Button text: Recall \[event_envoy.GetHerHim\] to \[Root.Capital.GetName\] for retraining. (key `envoy_events.3.C1`)

This button text is used if:

- Is not a Gestalt Consciousness

### Effects

- **Target "event envoy":**
  - Unassign leader
  - +1080 Set Cooldown

## Flags set by this event

`recent_envoy_event`, `silly_envoy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
