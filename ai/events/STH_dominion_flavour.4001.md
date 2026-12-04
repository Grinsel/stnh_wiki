# Greetings from your neighbours the Dominion

- **Type:** Event
- **ID:** `STH_dominion_flavour.4001`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4001](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Greetings from your neighbours the Dominion (text key `STH_dominion_flavour.4001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Hello, \[Root.GetRulerTitle\] \[Root.GetRulerName\] we greet you from the mighty Dominion with an offer that you would be wise to accept. We are a technologically advanced and millennia old power, founded under the absolute rule of a group of the wise and mighty Founders and we welcome you to share in the glory of our empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"dominion_targeted_country"* (200 days)

## Options (3)

1. What if we refuse?
2. We reject your offer.
3. We accept your offer.

## Option 1 of 3: What if we refuse?

Button text key: `STH_dominion_flavour.4001.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Rejecting the gracious offer from the Founders would be very unwise, surely you wouldn't reject our kindness.

## Option 2 of 3: We reject your offer.

Button text key: `STH_dominion_flavour.4001.b`

### Effects

- **Response text:** STH Dominion Flavour.4001.B.Response
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_flavour.4002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4002.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **Blocked** if
  - Relative power: \[{"who":"event_target:the_dominion"},{"category":"fleet"},{"value":{"\<=":"equivalent"}}\]
- **More likely (x10)** if
  - Country flag *"major_faction"* is set OR Country flag *"krenim_imperium"* is set OR Country flag *"haakonian_order"* is set OR Country flag *"vidiian_sodality"* is set OR Is Sth Fallen Empire:
- **More likely (x5)** if Country flag *"significant_power"* is set
- **More likely (x1.5)** if
  - **Opinion Level:**
    - Who: Event Target:The Dominion
    - Level: at most poor

### Triggers events

- [Offer Rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4002.md) (`STH_dominion_flavour.4002`)

## Option 3 of 3: We accept your offer.

Button text key: `STH_dominion_flavour.4001.c`

### Effects

- **Response text:** STH Dominion Flavour.4001.C.Response
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_flavour.4003](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4003.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x2.5)** if
  - Relative power: \[{"who":"event_target:the_dominion"},{"category":"fleet"},{"value":{"\>=":"superior"}}\]
- **Blocked** if
  - Country flag *"major_faction"* is set OR Is Sth Fallen Empire:
- **Less likely (x0.25)** if
  - Country flag *"significant_power"* is set OR Country flag *"krenim_imperium"* is set OR Country flag *"haakonian_order"* is set OR Country flag *"vidiian_sodality"* is set
- **Less likely (x0.5)** if
  - Years passed: fewer than 80

### Triggers events

- [New member joins the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4003.md) (`STH_dominion_flavour.4003`)

## Triggered By (1)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4000.md) (`STH_dominion_flavour.4000`) - via option 1 "Target \[dom_member_target_1.GetName\].", option 2 "Target \[dom_member_target_2.GetName\].", option 3 "Target \[dom_member_target_3.GetName\].", option 4 "Target \[dom_member_target_4.GetName\]."

## Triggers (2)

Events this event fires:

- [Offer Rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4002.md) (`STH_dominion_flavour.4002`) - from option 2
- [New member joins the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4003.md) (`STH_dominion_flavour.4003`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4000.md) (`STH_dominion_flavour.4000`)
- depth 13: [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`) <- **this event**

## Flags set by this event

`dominion_targeted_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
