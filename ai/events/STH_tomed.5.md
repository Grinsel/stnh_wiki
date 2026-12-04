# Federation Backs Down

- **Type:** Event
- **ID:** `STH_tomed.5`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.5](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Federation Backs Down (text key `STH_tomed.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterpriseB` ([image](https://www.stnewhorizons.org/pictures/enterpriseB.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

It is clear the threat of directly challenging the Romulan Star Empire, was just too much for the cowards on \[ufp_country_tomed.capital_scope\] and they have backed down. The Romulan Star Empire remains supreme.

## Options (3)

1. This is not in our interests.
2. Send in the Tal Shiar.
3. Send in the Tal Shiar.

## Option 1 of 3: This is not in our interests.

Button text key: `STH_tomed.5.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Set country flag *"romulan_tomed_incident_ignore"*

### Flags set

`romulan_tomed_incident_ignore`

## Option 2 of 3: Send in the Tal Shiar.

Button text key: `STH_tomed.5.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100
- **For any owned leader where:**
  - Has trait **Tal Shiar Operative**

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Set country flag *"romulan_tomed_incident_talshiar"*
- **Enable special project:**
  - Name: Tal Shiar Investigation
  - Location: Root.Capital Scope
- **Enable special project:**
  - Name: Tal Shiar Investigation
  - Location: Root.Capital Scope

### Flags set

`romulan_tomed_incident_talshiar`

## Option 3 of 3: Send in the Tal Shiar.

Button text key: `STH_tomed.5.b`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Set country flag *"romulan_tomed_incident_talshiar"*
- Trigger event [STH_tomed.54](https://www.stnewhorizons.org/ai/events/STH_tomed.54.md) after 15 days (random delay up to 5 days)

### Triggers events

- [`STH_tomed.54`](https://www.stnewhorizons.org/ai/events/STH_tomed.54.md)

### Flags set

`romulan_tomed_incident_talshiar`

## Triggered By (1)

Events that fire this event:

- [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`) - via option 3 "Speed up our cloaking tech research."

## Triggers (1)

Events this event fires:

- [`STH_tomed.54`](https://www.stnewhorizons.org/ai/events/STH_tomed.54.md) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation Backs Down](https://www.stnewhorizons.org/ai/events/STH_tomed.5.md) (`STH_tomed.5`) <- **this event**

## Flags set by this event

`romulan_tomed_incident_ignore`, `romulan_tomed_incident_talshiar`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
