# Meddling Envoys

- **Type:** Event
- **ID:** `STH_envoy_events.1`
- **Listed in:** [Events > STH_envoy_events](https://www.stnewhorizons.org/ai/events/groups/sth-envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.1](https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_envoy_events` (faction: generic, category: misc, 10 events)
- **Title:** Meddling Envoys (text key `STH_envoy_events.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_envoy_flavour.txt`

## Description

The \[envoy_source.GetOwnerName\] envoy, \[event_envoy.GetName\], has been causing a great amount of harm in \[event_envoy.GetHerHis\] efforts to represent \[envoy_source.GetOwnerName\] interests in \[Root.Capital.GetName\]. Right from \[event_envoy.GetHerHis\] first arrival, \[event_envoy.GetSheHe\] has criticised our government's efforts in various high profile meetings and in front of other empires. Our agencies have devised a plan to end the meddling of \[event_envoy.GetHerHim\], our efforts would be done under the cover of dark.

Allowing this scheme to succeed would certainly be benefit us, but having a foreign dignitary die whilst in our care could impact us negatively.

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Is not an Assimilator
- Is Infester: **no**
- Has origin **Intrigue** OR Has Obsidian Order: OR Has Tal Shiar:
- Is not a Gestalt Consciousness
- **None of these:**
  - Has **Fanatic Egalitarian** ethic
  - Has **Xenophile** ethic
  - Has **Fanatic Xenophile** ethic
- **Not:** Country flag *"recent_envoy_event"* is set
- Known empires: more than 1
- **For any relation where:**
  - Is Harming Relations With: Root
  - **For any envoy where:**
    - **Has Envoy Task:**
      - Task: Harm Relations
      - **Target:** root
  - Is not a Gestalt Consciousness
  - **Not:** Country flag *"recent_envoy_event"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_envoy_event"* (5400 days)
- **Random Relation:**
  - **Where:**
    - Is Harming Relations With: Root
    - **For any envoy where:**
      - **Has Envoy Task:**
        - Task: Harm Relations
        - **Target:** root
    - Is not a Gestalt Consciousness
    - **Not:** Country flag *"recent_envoy_event"* is set
  - Remember this as target *"envoy_source"*
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Harm Relations
        - **Target:** root
    - Remember this as target *"event_envoy"*

## Options (3)

1. The is beneath us.
2. The envoy must die.
3. Send in an agent to carry out the task.

## Option 1 of 3: The is beneath us.

Button text key: `STH_envoy_events.1.a`

### Effects

- Tiny Fixed Influence Cost: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x2)** if
  - Is Egalitarian OR Is Xenophile OR Is Pacifist

## Option 2 of 3: The envoy must die.

Button text key: `STH_envoy_events.1.b`

### Effects

- **Target "envoy source":**
  - **Tooltip info:**
    - Apply opinion modifier *"opinion_kills_envoys"* towards The root scope
  - ***Behind the scenes:***
    - **Randomly choose one of:**
      - **70:**
        - Trigger event [STH_envoy_events.2](https://www.stnewhorizons.org/ai/events/STH_envoy_events.2.md) after 5 days
        - Set country flag *"recent_envoy_event"* (5400 days)
      - **30:**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - Is Authoritarian OR Is Xenophobe OR Is Militarist
- **More likely (x2)** if Is Rival: Event Target:Envoy Source

### Triggers events

- [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/STH_envoy_events.2.md) (`STH_envoy_events.2`)

### Flags set

`recent_envoy_event`

## Option 3 of 3: Send in an agent to carry out the task.

Button text key: `STH_envoy_events.1.c`

### Shows if

The option is only shown if:

- Has Tal Shiar: OR Has Obsidian Order:

### Triggers events

- [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/STH_envoy_events.2.md) (`STH_envoy_events.2`)

## Triggered By (1)

Events that fire this event:

- [`STH_envoy_events.1001`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1001.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/STH_envoy_events.2.md) (`STH_envoy_events.2`) - from option 2, option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md)
- depth 1: [`STH_envoy_events.1001`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1001.md)
- depth 2: [Meddling Envoys](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1.md) (`STH_envoy_events.1`) <- **this event**
- depth 3: [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/STH_envoy_events.2.md) (`STH_envoy_events.2`)

## Flags set by this event

`recent_envoy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
