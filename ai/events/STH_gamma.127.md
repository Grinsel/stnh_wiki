# Response to our message

- **Type:** Event
- **ID:** `STH_gamma.127`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.127](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.127)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Response to our message (text key `STH_gamma.127.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_quickening1` ([image](https://www.stnewhorizons.org/pictures/the_quickening_1.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The fools in the \[gamma_mission_teplan.GetName\] are standing by their actions on Teplan, their arrogance stance only further demonstrates why solids can not be trusted.

This insolence should not go unpunished.

**Condition** (this text is used if):

- Country flag *"teplan_stand_by"* is set

## Description variant 2 of 3

Those cowards in the \[gamma_mission_teplan.GetName\] have trembled in fear of our words and uttered an apology for their actions on Teplan.

As the Jem'Hadar say victory is life.

**Condition** (this text is used if):

- Country flag *"teplan_apologise"* is set

## Description variant 3 of 3

The idiots in \[gamma_mission_teplan.GetName\] believe they can lie to us and deny their actions on Teplan, however we see through their words and know the truth, any continued action against our interests should be dealt with most severely.

**Condition** (this text is used if):

- Country flag *"teplan_deny"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"gamma_mission_teplan"* is set
  - Remember this as target *"gamma_mission_teplan"*

## Options (3)

1. Understood.
2. Let them fear us.
3. They are a threat to the Link.

## Option 1 of 3: Understood.

Button text key: `sth_understood`

## Option 2 of 3: Let them fear us.

Button text key: `STH_gamma.127.a`

### Requires

The option can only be picked if:

- Country flag *"teplan_apologise"* is set

## Option 3 of 3: They are a threat to the Link.

Button text key: `STH_gamma.127.b`

### Requires

The option can only be picked if:

- Country flag *"teplan_stand_by"* is set

### Effects

- **Add Threat:**
  - Who: Event Target:Gamma Mission Teplan
  - `amount = 15`

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission from the Dominion](https://www.stnewhorizons.org/ai/events/STH_gamma.126.md) (`STH_gamma.126`) - via option 1 "We stand by our actions.", option 2 "We apologise for our actions.", option 3 "It wasn't us!"

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Unable to find a cure for the Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) (`STH_gamma.124`)
- depth 5: [Interference detected on Teplan](https://www.stnewhorizons.org/ai/events/STH_gamma.125.md) (`STH_gamma.125`)
- depth 6: [Incoming Transmission from the Dominion](https://www.stnewhorizons.org/ai/events/STH_gamma.126.md) (`STH_gamma.126`)
- depth 7: [Response to our message](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) (`STH_gamma.127`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
