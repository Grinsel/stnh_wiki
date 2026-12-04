# Encounter in \[From.From.From.GetName\]

- **Type:** Event
- **ID:** `STH_onaction.11`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.11](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** Encounter in \[From.From.From.GetName\] (text key `action.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_star_chart` ([image](https://www.stnewhorizons.org/pictures/star_chart.webp))
- **Source file:** `STH_onaction_events.txt`

## Description

We have encountered some form of alien vessels in the \[From.From.From.GetName\] System! These strange objects have been flagged as \[From.GetName\] until we can learn more about them.

We should proceed with caution...

## Trigger Conditions

The event can only fire if:

- Is a normal country
- The capital planet exists
- **FROM:**
  - Country type is **Undine**

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `action.10.a`

### Effects

- Establish Communications No Message: FROM
- Trigger event [STH_undine_crisis.101](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md)

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_first_contact`

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`) <- **this event**
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- depth 2: [`STH_undine_crisis.102`](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.102.md)
- depth 3: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`)
- depth 4: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.58.md) (`STH_undine_story.58`)
- depth 4: [Message from the Psi Commune](https://www.stnewhorizons.org/ai/events/STH_undine_story.60.md) (`STH_undine_story.60`)
- depth 4: [The Purge](https://www.stnewhorizons.org/ai/events/STH_undine_story.70.md) (`STH_undine_story.70`)
- depth 5: [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.53.md) (`STH_undine_story.53`)
- depth 5: [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.54.md) (`STH_undine_story.54`)
- depth 5: [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.55.md) (`STH_undine_story.55`)
- depth 5: [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.56.md) (`STH_undine_story.56`)
- depth 5: [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.57.md) (`STH_undine_story.57`)
- depth 5: [The Undine Supremacy](https://www.stnewhorizons.org/ai/events/STH_undine_story.61.md) (`STH_undine_story.61`)
- depth 5: [Open Rifts to invade](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) (`STH_undine_story.71`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
