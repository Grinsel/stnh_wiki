# Insulting \[envoy_source.GetAdj\] Envoy

- **Type:** Event
- **ID:** `envoy_events.1`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.1](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Insulting \[envoy_source.GetAdj\] Envoy (text key `envoy_events.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_assembly_fight` ([image](https://www.stnewhorizons.org/pictures/assembly_fight.webp))
- **Source file:** `envoy_events.txt`

## Description

It appears that a mischievous third party was able to hack into the translation software of the \[envoy_source.GetAdj\] envoy to \[Root.Capital.GetName\], \[event_envoy.GetName\], so that instead of uttering magnanimous platitudes, \[event_envoy.GetSheHe\] began spewing vicious insults that left none unscathed. The malfunction in \[event_envoy.GetHerHis\] equipment was duly uncovered, but not before \[Root.GetRulerTitle\] \[Root.GetRulerName\] was declared to be a "vile \[ruler_species.GetNameInsult\]" - a grave insult which surely calls for a response.

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Is not an Assimilator
- Is Infester: **no**
- **For any relation where:**
  - Is Improving Relations With: Root
  - **Not:** Country flag *"recent_envoy_event"* is set
  - **Not:** Is the same species as The root scope
  - **Not:** Is the same species as The root scope -> Ruler
  - **For any envoy where:**
    - **Has Envoy Task:**
      - Task: Improve Relations
      - **Target:** root
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
- **Not:** Country flag *"recent_envoy_event"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_envoy_event"* (5400 days)
- **Random Relation:**
  - **Where:**
    - Is Improving Relations With: Root
    - **Not:** Country flag *"recent_envoy_event"* is set
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - **For any envoy where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
        - **Target:** root
      - **Not:** Is the same species as The root scope
      - **Not:** Is the same species as The root scope -> Ruler
  - Set country flag *"recent_envoy_event"* (5400 days)
  - Remember this as target *"envoy_source"*
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
        - **Target:** root
      - **Not:** Is the same species as The root scope
      - **Not:** Is the same species as The root scope -> Ruler
    - Remember this as target *"event_envoy"*
- **Ruler -> The species:**
  - Remember this as target *"ruler_species"*

## Options (2)

1. How rude.
2. Well, that was funny!

## Option 1 of 2: How rude.

Button text key: `envoy_events.1.A`

### Effects

- Small Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - Set country flag *"envoy_insult_taken"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Less likely (x0.25)** if
  - Has Defensive Pact: Event Target:Envoy Source OR Is In Federation With: Event Target:Envoy Source
- **Less likely (x0.5)** if
  - **Opinion Level:**
    - Who: Event Target:Envoy Source
    - Level: at least good
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: Event Target:Envoy Source
    - Level: at most poor
- **More likely (x2)** if Is Rival: Event Target:Envoy Source

### Flags set

`envoy_insult_taken`

## Option 2 of 2: Well, that was funny!

Button text key: `envoy_events.1.B`

### Effects

- Apply modifier **"Xeno Comedy"** for 3600 days
- ***Behind the scenes:***
  - Set country flag *"envoy_insult_laughed_at"*

### Flags set

`envoy_insult_laughed_at`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "envoy source":**
    - Trigger event [envoy_events.2](https://www.stnewhorizons.org/ai/events/envoy_events.2.md)

## Triggers (1)

Events this event fires:

- [Translation Software Malfunction](https://www.stnewhorizons.org/ai/events/envoy_events.2.md) (`envoy_events.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Insulting \[envoy_source.GetAdj\] Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.1.md) (`envoy_events.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Insulting \[envoy_source.GetAdj\] Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.1.md) (`envoy_events.1`) <- **this event**
- depth 1: [Translation Software Malfunction](https://www.stnewhorizons.org/ai/events/envoy_events.2.md) (`envoy_events.2`)

## Flags set by this event

`envoy_insult_laughed_at`, `envoy_insult_taken`, `recent_envoy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
