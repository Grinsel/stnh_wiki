# The Weak Shall Perish

- **Type:** Event
- **ID:** `STH_undine_story.59`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.59](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.59)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** The Weak Shall Perish (text key `STH_undine_story.59.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The War Commune has been called to make a decision that will impact all Undine. These unclean creatures dared to enter the sanctity of our domain and they launched a fleet against us. This cannot go unchallenged. What will the decision be.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set

## Options (2)

1. War.
2. No War.

## Option 1 of 2: War.

Button text key: `STH_undine_story.59.a`

### Effects

- Set country flag *"undine_invasion_war"*
- ***Behind the scenes:***
  - Trigger event [STH_undine_story.70](https://www.stnewhorizons.org/ai/events/STH_undine_story.70.md) after 30 days (random delay up to 10 days)
  - Trigger event [STH_fix.29](https://www.stnewhorizons.org/ai/events/STH_fix.29.md) after 6 days

### Triggers events

- [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- [The Purge](https://www.stnewhorizons.org/ai/events/STH_undine_story.70.md) (`STH_undine_story.70`)

### Flags set

`undine_invasion_war`

## Option 2 of 2: No War.

Button text key: `STH_undine_story.59.b`

### Effects

- Set country flag *"undine_invasion_peace"*
- ***Behind the scenes:***
  - Trigger event [STH_undine_story.60](https://www.stnewhorizons.org/ai/events/STH_undine_story.60.md) after 400 days (random delay up to 50 days)

### Triggers events

- [Message from the Psi Commune](https://www.stnewhorizons.org/ai/events/STH_undine_story.60.md) (`STH_undine_story.60`)

### Flags set

`undine_invasion_peace`

## Triggered By (1)

Events that fire this event:

- [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.58.md) (`STH_undine_story.58`) - via option 1 "The Weak Shall Perish"

## Triggers (3)

Events this event fires:

- [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md) - from option 1
- [Message from the Psi Commune](https://www.stnewhorizons.org/ai/events/STH_undine_story.60.md) (`STH_undine_story.60`) - from option 2
- [The Purge](https://www.stnewhorizons.org/ai/events/STH_undine_story.70.md) (`STH_undine_story.70`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- depth 3: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`) <- **this event**

## Flags set by this event

`undine_invasion_peace`, `undine_invasion_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
