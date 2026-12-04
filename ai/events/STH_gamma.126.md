# Incoming Transmission from the Dominion

- **Type:** Event
- **ID:** `STH_gamma.126`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.126](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.126)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Incoming Transmission from the Dominion (text key `STH_gamma.126.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

This is a message for \[Root.GetRulerName\] of \[Root.GetName\], your interference in curing the Teplan Blight has not gone un-noticed by the forces within the Dominion. Your actions will not be allowed to continue and there will be retribution for your acts against the Dominion, just as the punishment for the Teplans was severe.

You have been warned.

**Condition** (this text is used if):

- Country flag *"cured_the_quickening"* is set

## Description variant 2 of 2

This is a message for \[Root.GetRulerName\] of \[Root.GetName\], your failed attempt to cure Teplan Blight demonstrates the solids ignorance, repeated interference in our affairs will lead to your destruction.

You have been warned.

**Condition** (this text is used if):

- Country flag *"not_cured_the_quickening"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Changeling Empire: **yes**
  - Remember this as target *"changeling_empire"*

## Options (3)

1. We stand by our actions.
2. We apologise for our actions.
3. It wasn't us!

## Option 1 of 3: We stand by our actions.

Button text key: `STH_gamma.126.a`

### Effects

- **Response text:** We have warned you solid, and we will not hesitate in destroying the next ship that crosses us.
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Set country flag *"teplan_stand_by"*
  - Trigger event [STH_gamma.127](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) after 2 days

### Triggers events

- [Response to our message](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) (`STH_gamma.127`)

### Flags set

`teplan_stand_by`

## Option 2 of 3: We apologise for our actions.

Button text key: `STH_gamma.126.b`

### Effects

- **Response text:** Do not repeat them and stay clear of our space.
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Set country flag *"teplan_apologise"*
  - Trigger event [STH_gamma.127](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) after 2 days

### Triggers events

- [Response to our message](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) (`STH_gamma.127`)

### Flags set

`teplan_apologise`

## Option 3 of 3: It wasn't us!

Button text key: `STH_gamma.126.c`

### Effects

- **Response text:** Your denial only makes you look weak.
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Set country flag *"teplan_deny"*
  - Trigger event [STH_gamma.127](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) after 2 days

### Triggers events

- [Response to our message](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) (`STH_gamma.127`)

### Flags set

`teplan_deny`

## Triggered By (1)

Events that fire this event:

- [Interference detected on Teplan](https://www.stnewhorizons.org/ai/events/STH_gamma.125.md) (`STH_gamma.125`) - via option 2 "Take no action."

## Triggers (1)

Events this event fires:

- [Response to our message](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) (`STH_gamma.127`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Unable to find a cure for the Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) (`STH_gamma.124`)
- depth 5: [Interference detected on Teplan](https://www.stnewhorizons.org/ai/events/STH_gamma.125.md) (`STH_gamma.125`)
- depth 6: [Incoming Transmission from the Dominion](https://www.stnewhorizons.org/ai/events/STH_gamma.126.md) (`STH_gamma.126`) <- **this event**

## Flags set by this event

`teplan_apologise`, `teplan_deny`, `teplan_stand_by`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
