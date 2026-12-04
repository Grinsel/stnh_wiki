# Transmission From Romulus

- **Type:** Event
- **ID:** `STH_tomed.8`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.8](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Transmission From Romulus (text key `STH_tomed.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Federation fools I bring you a threat from your superiors in the Romulan Star Empire.

We know all about your attempt to duplicate our Cloaking Technology, which you no doubt stole from us in the first place.

You will cease all efforts to duplicate our cloaking devices and withdraw your fleets from our borders or face the consequences of displeasing Romulus.

## Options (4)

1. This is confidential information!
2. Lie to them.
3. We do not back down from bullies.
4. Back down.

## Option 1 of 4: This is confidential information!

Button text key: `STH_tomed.8.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** No secret you keep is safe from the eyes of Romulus.

## Option 2 of 4: Lie to them.

Button text key: `STH_tomed.8.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Your pathetic attempts to deceive us do not fool us \[This.GetSpeciesName\], we know!

## Option 3 of 4: We do not back down from bullies.

Button text key: `STH_tomed.8.c`

### Effects

- **Response text:** You will learn to respect us Starfleet.
- **Target "romulan star empire":**
  - Set country flag *"romulan_tomed_incident_ufp_escalate"*
  - Trigger event [STH_tomed.9](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) after 2 days

### Triggers events

- [Reponse from Starfleet Command](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) (`STH_tomed.9`)

### Flags set

`romulan_tomed_incident_ufp_escalate`

## Option 4 of 4: Back down.

Button text key: `STH_tomed.8.d`

### Effects

- **Response text:** It is good that you know your place.
- **Target "romulan star empire":**
  - Set country flag *"romulan_tomed_incident_ufp_backdown"*
  - Trigger event [STH_tomed.9](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) after 2 days

### Triggers events

- [Reponse from Starfleet Command](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) (`STH_tomed.9`)

### Flags set

`romulan_tomed_incident_ufp_backdown`

## Triggered By (2)

Events that fire this event:

- [Federation Cloaking Technology](https://www.stnewhorizons.org/ai/events/STH_tomed.6.md) (`STH_tomed.6`) - via option 1 "Confront them."
- [`STH_tomed.54`](https://www.stnewhorizons.org/ai/events/STH_tomed.54.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Reponse from Starfleet Command](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) (`STH_tomed.9`) - from option 3, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [Reponse from Starfleet Command](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) (`STH_tomed.9`)
- depth 8: [Transmission From Romulus](https://www.stnewhorizons.org/ai/events/STH_tomed.8.md) (`STH_tomed.8`) <- **this event**

## Flags set by this event

`romulan_tomed_incident_ufp_backdown`, `romulan_tomed_incident_ufp_escalate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
