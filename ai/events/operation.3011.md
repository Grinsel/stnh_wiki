# Smear Campaign Detected

- **Type:** Event
- **ID:** `operation.3011`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.3011](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.3011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Smear Campaign Detected (text key `operation.3011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

The \[smear_campaign_target.GetName\] appear to have enemies in the \[from.GetName\]. Our Encryption protocols have flagged a series of strange and almost-anonymous messages. They comprise a dossier of slander against us, supposedly authored by our \[smear_campaign_target.GetAdj\] neighbors - but the assertions are, in fact, elaborate fakes.

We now face a choice: expose what little we know about this deception to the \[smear_campaign_target.GetName\], or else keep quiet about our ability to cope with hostile espionage. Even if we do mask the true extent of our abilities, we may still draw this shady enemy out - but only if we act upon the information they've supplied as though it were genuine.

## Trigger Conditions

The event can only fire if:

- Target "smear campaign instigator" exists
- Target "smear campaign target" exists

## Options (2)

1. Play along. We'll keep this deception to ourselves.
2. Inform the \[smear_campaign_target.GetName\].

## Option 1 of 2: Play along. We'll keep this deception to ourselves.

Button text key: `operation.3010.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 15

### Effects

- Gain Influence -15
- **The root scope:**
  - Apply opinion modifier *"opinion_smear_campaign_insulted"* towards Target "smear campaign target"
- **If the following is true:**
  - Has Federation: **yes**
  - **Target "insidious plot country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation
- **Then do:**
  - **The federation:**
    - -15 Add Cohesion
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`
  - `max = 500`
- ***Behind the scenes:***
  - Remove country flag *"smear_campaign_insulted"*
  - *@event_target = true*
  - `smear_campaign_instigator = true`
  - **Target "smear campaign target":**
    - Trigger event [envoy_events.101](https://www.stnewhorizons.org/ai/events/envoy_events.101.md) after 1 days

### Triggers events

- [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.101.md) (`envoy_events.101`)

## Option 2 of 2: Inform the \[smear_campaign_target.GetName\].

Button text key: `operation.3010.b`

**Tooltip:** *The \[smear_campaign_target.GetName\] may choose to reward us with political Favors.* (key `operation.3010.favortooltip`)

### Effects

- **The root scope:**
  - Apply opinion modifier *"opinion_smear_campaign_caught"* towards Target "smear campaign instigator"
- **Target "smear campaign target":**
  - Trigger event [operation.3020](https://www.stnewhorizons.org/ai/events/operation.3020.md)

### Triggers events

- [Smear Campaign Exposed](https://www.stnewhorizons.org/ai/events/operation.3020.md) (`operation.3020`)

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`) - via option 1 "Excellent."

## Triggers (2)

Events this event fires:

- [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.101.md) (`envoy_events.101`) - from option 1
- [Smear Campaign Exposed](https://www.stnewhorizons.org/ai/events/operation.3020.md) (`operation.3020`) - from option 2

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3011.md) (`operation.3011`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
