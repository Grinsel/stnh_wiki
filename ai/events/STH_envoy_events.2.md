# Murder on \[From.Capital.GetName\]!

- **Type:** Event
- **ID:** `STH_envoy_events.2`
- **Listed in:** [Events > STH_envoy_events](https://www.stnewhorizons.org/ai/events/groups/sth-envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.2](https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_envoy_events` (faction: generic, category: misc, 10 events)
- **Title:** Murder on \[From.Capital.GetName\]! (text key `STH_envoy_events.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeath` ([image](https://www.stnewhorizons.org/pictures/leaderDeath.webp))
- **Source file:** `STH_envoy_flavour.txt`

## Description

\[event_envoy.GetName\] - the envoy we sent to mediate our disagreements with the \[From.GetName\] - has been found dead, our internal security services believe they have been murdered!

Whilst we do not have conclusive evidence the \[From.GetAdj\] authorities have not offered convincing evidence that they were not behind the death of our envoy.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Is Infester: **no**

## Options (2)

1. They shall pay for this crime.
2. We cannot act without evidence.

## Option 1 of 2: They shall pay for this crime.

Button text key: `STH_envoy_events.2.a`

### Effects

- **If the following is true:**
  - Country flag *"klingon_empire"* is set
- **Then do:**
  - **Add Casus Belli:**
    - Type: Cb Honour Revenge
    - Who: From
    - `days = 360`
- **Otherwise:**
  - **Add Casus Belli:**
    - Type: Cb Revenge
    - Who: From
    - `days = 360`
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

## Option 2 of 2: We cannot act without evidence.

Button text key: `STH_envoy_events.2.b`

### Effects

- Medium Fixed Influence Cost: **yes**
- Apply opinion modifier *"opinion_concerned"* towards The source

## Triggered By (1)

Events that fire this event:

- [Meddling Envoys](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1.md) (`STH_envoy_events.1`) - via option 2 "The envoy must die.", option 3 "Send in an agent to carry out the task."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md)
- depth 1: [`STH_envoy_events.1001`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1001.md)
- depth 2: [Meddling Envoys](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1.md) (`STH_envoy_events.1`)
- depth 3: [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/STH_envoy_events.2.md) (`STH_envoy_events.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
