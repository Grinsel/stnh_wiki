# The Weak Shall Perish

- **Type:** Event
- **ID:** `STH_undine_story.58`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.58](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.58)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** The Weak Shall Perish (text key `STH_undine_story.58.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

We have gathered enough information on these inferior biological creatures, we can see that they pollute biology with chemicals and technology. The are unclean and pose too great a risk to remain a threat to our home.

Using the DNA we have collected from the worlds we have scanned our genetic modifiers have created a virus which should break down their biology and slowly convert it to our superior biomass. We shall infest their worlds and purify them in our image.

Our infestation class ships will be unstoppable. The commune must conviene to decide our next actions.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Country flag *"undine_planet_investigation"* is set
- **Not:** Country flag *"undine_planet_investigation_complete"* is set
- Country flag *"undine_planet_inv_1"* is set OR Country flag *"undine_planet_inv_2"* is set OR Country flag *"undine_planet_inv_3"* is set
- Country flag *"undine_planet_inv_1"* is set OR Country flag *"undine_planet_inv_4"* is set OR Country flag *"undine_planet_inv_5"* is set
- Country flag *"undine_planet_inv_1"* is set OR Country flag *"undine_planet_inv_3"* is set OR Country flag *"undine_planet_inv_5"* is set
- Country flag *"undine_planet_inv_2"* is set OR Country flag *"undine_planet_inv_4"* is set OR Country flag *"undine_planet_inv_5"* is set
- Country flag *"undine_planet_inv_3"* is set OR Country flag *"undine_planet_inv_4"* is set OR Country flag *"undine_planet_inv_5"* is set
- Country flag *"undine_planet_inv_2"* is set OR Country flag *"undine_planet_inv_3"* is set OR Country flag *"undine_planet_inv_4"* is set OR Country flag *"undine_planet_inv_5"* is set
- Country flag *"undine_planet_inv_1"* is set OR Country flag *"undine_planet_inv_2"* is set OR Country flag *"undine_planet_inv_3"* is set OR Country flag *"undine_planet_inv_4"* is set OR Country flag *"undine_planet_inv_5"* is set

## Options (1)

1. The Weak Shall Perish

## Option 1 of 1: The Weak Shall Perish

Button text key: `STH_weak_shall_perish`

### Effects

- Set country flag *"undine_planet_investigation_complete"*
- ***Behind the scenes:***
  - **Abort Special Project:**
    - Type: Investigate \[undine_target_1.GetName\]
  - **Abort Special Project:**
    - Type: Investigate \[undine_target_2.GetName\]
  - **Abort Special Project:**
    - Type: Investigate \[undine_target_3.GetName\]
  - **Abort Special Project:**
    - Type: Investigate \[undine_target_4.GetName\]
  - **Abort Special Project:**
    - Type: Investigate \[undine_target_5.GetName\]
  - **Give Technology:**
    - Tech: The Mutating Death
    - Message: **yes**
  - **Give Technology:**
    - Tech: Undine Biological Infestation
    - Message: **yes**
  - Trigger event [STH_undine_story.59](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) after 5 days

### Triggers events

- [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`)

### Flags set

`undine_planet_investigation_complete`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (5)

Events that fire this event:

- [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.53.md) (`STH_undine_story.53`) - via option 1 "The Weak Shall Perish"
- [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.54.md) (`STH_undine_story.54`) - via option 1 "The Weak Shall Perish"
- [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.55.md) (`STH_undine_story.55`) - via option 1 "The Weak Shall Perish"
- [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.56.md) (`STH_undine_story.56`) - via option 1 "The Weak Shall Perish"
- [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.57.md) (`STH_undine_story.57`) - via option 1 "The Weak Shall Perish"

## Triggers (1)

Events this event fires:

- [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- depth 3: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`)
- depth 4: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.58.md) (`STH_undine_story.58`) <- **this event**

## Flags set by this event

`undine_planet_investigation_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
