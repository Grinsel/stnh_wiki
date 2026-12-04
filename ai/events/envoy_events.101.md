# Scandalous Insult

- **Type:** Event
- **ID:** `envoy_events.101`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.101](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Scandalous Insult (text key `envoy_events.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_alien_segregation` ([image](https://www.stnewhorizons.org/pictures/alien_segregation.webp))
- **Source file:** `envoy_events.txt`

## Description

The \[from.GetName\] say they have taken offense at a misdemeanor carried out by one of our officials. They have not named the official, nor even described the nature of the insult. Instead we have received little more than a burst of indignation, and an abrupt end to communications.

It's possible that this rare breach in diplomacy is the work of some other, meddling party; it could just as easily be an honest misunderstanding.

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (1)

1. Either way, diplomacy just got trickier.

## Option 1 of 1: Either way, diplomacy just got trickier.

Button text: Either way, diplomacy just got trickier. (key `envoy_events.101.a`)

This button text is used if:

- Is Unfriendly: **no**

## Triggered By (2)

Events that fire this event:

- [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.100.md) (`envoy_events.100`) - via option 1 "This is an outrage!"
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3011.md) (`operation.3011`) - via option 1 "Play along. We'll keep this deception to ourselves."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.100.md) (`envoy_events.100`)
- depth 2: [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.101.md) (`envoy_events.101`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
