# Murder on \[From.Capital.GetName\]!

- **Type:** Event
- **ID:** `envoy_events.6`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.6](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Murder on \[From.Capital.GetName\]! (text key `envoy_events.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_assembly_fight` ([image](https://www.stnewhorizons.org/pictures/assembly_fight.webp))
- **Source file:** `envoy_events.txt`

## Description

\[event_envoy.GetName\] - the envoy we sent to mediate our disagreements with the \[From.GetName\] - has been murdered! \[event_envoy.GetSheHeCap\] disappeared without a trace several days ago, missing \[event_envoy.GetHerHis\] scheduled sync with the \[Root.GetRulerTitle\]'s council. After several days of searching, \[event_envoy.GetHerHis\] remains were found in a storage container destined to be incinerated.

The \[From.GetAdj\] authorities have been strangely evasive when asked to investigate, arousing suspicions that they were behind the killing - especially since \[event_envoy.GetName\] had been highly critical of the \[From.GetGovernmentName\] in recent times.

## Options (1)

1. They will pay for this.

## Option 1 of 1: They will pay for this.

Button text key: `envoy_events.6.A`

### Effects

- Apply opinion modifier *"opinion_kills_envoys"* towards The source
- **If the following is true:**
  - Is In Federation With: From
- **Then do:**
  - **The federation:**
    - -50 Add Cohesion
- **The source:**
  - Apply modifier **"Envoy Disappearances"** for 3600 days
- **Target "event envoy":**
  - **Kill leader:**
    - Show Notification: **yes**

## Triggered By (1)

Events that fire this event:

- [A Most Irritating Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.5.md) (`envoy_events.5`) - via option 2 "Let us be rid of this troublesome envoy."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [A Most Irritating Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.5.md) (`envoy_events.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Most Irritating Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.5.md) (`envoy_events.5`)
- depth 1: [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/envoy_events.6.md) (`envoy_events.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
