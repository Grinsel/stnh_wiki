# Dominion Membership rejected

- **Type:** Event
- **ID:** `STH_dominion_flavour.5003`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5003](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Dominion Membership rejected (text key `STH_dominion_flavour.5003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Greetings Founder, I am \[dominionAccessionStateRuler.GetName\] representing the interests \[dominionAccessionState.GetName\], we have reviewed the offered membership and we feel that this is not for us. There are too many differences between our cultures and we have concerns about a number of your policies and tactics. Please consider this a formal rejection of your offer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionAccessionState"* is set
  - Remember this as target *"dominionAccessionState"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionAccessionState"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"dominionAccessionStateRuler"*

## Options (3)

1. Very well, you are on your own.
2. May we ask why you have decided this?
3. Nobody rejects the Dominion, you will join by force.

## Option 1 of 3: Very well, you are on your own.

Button text key: `STH_dominion_flavour.5003.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 25

### Effects

- **Response text:** Thank you for your understanding.
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"dominionAccessionState"* is set
    - Remove country flag *"dominionAccessionState"*
    - Set country flag *"dominionAccessionState_cooldown"* (3600 days)
- Gain Influence +100, Energy Credits +150, Minerals +100

### Flags set

`dominionAccessionState_cooldown`

## Option 2 of 3: May we ask why you have decided this?

Button text key: `STH_dominion_flavour.5003.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The ethics of the Dominion differ far too much from the core values in which we hold dear. We do not believe in many of the ideals the Dominion hold to.

## Option 3 of 3: Nobody rejects the Dominion, you will join by force.

Button text key: `STH_dominion_flavour.5003.c`

**Tooltip:** *If the Dominion is suitably superior to their target, they will be forced to become members of the Dominion.* (key `STH_dominion_flavour.5003.c.tooltip`)

### Effects

- **Response text:** We will not be bullied.
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 10`
        - **For any country where:**
          - Country flag *"the_dominion"* is set
          - Relative power: \[{"who":"event_target:dominionAccessionState"},{"value":{"\>=":"superior"}}\]
      - Trigger event [STH_dominion_flavour.5004](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5004.md) after 30 days (random delay up to 10 days)
    - **10:**
      - **Modifier:**
        - `factor = 10`
        - **For any country where:**
          - Country flag *"the_dominion"* is set
          - Relative power: \[{"who":"event_target:dominionAccessionState"},{"value":{"\<=":"equivalent"}}\]
      - Trigger event [STH_dominion_flavour.5005](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5005.md) after 30 days (random delay up to 10 days)
- Medium Fixed Influence Cost: **yes**

### Triggers events

- [Dominion Membership Accepted](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5004.md) (`STH_dominion_flavour.5004`)
- [Dominion Membership rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5005.md) (`STH_dominion_flavour.5005`)

## Triggers (2)

Events this event fires:

- [Dominion Membership Accepted](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5004.md) (`STH_dominion_flavour.5004`) - from option 3
- [Dominion Membership rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5005.md) (`STH_dominion_flavour.5005`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 12: [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`)
- depth 13: [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)
- depth 14: [New Member of the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) (`STH_dominion_flavour.5002`)
- depth 15: [Dominion Membership Accepted](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5004.md) (`STH_dominion_flavour.5004`)
- depth 16: [Dominion Membership rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5003.md) (`STH_dominion_flavour.5003`) <- **this event**

## Flags set by this event

`dominionAccessionState_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
