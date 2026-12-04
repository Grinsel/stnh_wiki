# The La Sirena

- **Type:** Event
- **ID:** `STH_synthetics.8`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.8](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The La Sirena (text key `STH_synthetics.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_LaSirena` ([image](https://www.stnewhorizons.org/pictures/la_sirena.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The negotiations to obtain a ship went well, and the Captain was presented with a fine vessel, La Sirena, an unregistered, warp-capable Kaplan F17 Speed Freighter operated by a crew of holographic eccentric replicas. The ship has been heavily modified with advanced weapons and a state of the art military warp reactor. This ship will be perfect for the mission.

## Description variant 2 of 2

Negotiations can always be a struggle, and so this one had proven to be, the only available unregistered vessel was the La Sirena, a rundown warp-capable Kaplan F17 Speed Freighter. The ship would get the crew to where they needed to be, but any major conflict would be a huge risk and to add insult to injury the ship dealer is asking for additional Latinum to complete the transaction.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"the_la_sirena_ongoing"*
- Set country flag *"la_sirena_recruited"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"la_sirena_crew_leader_fleet"* is set
  - Set Event Locked: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"la_sirena_crew_leader"* is set
  - Remember this as target *"la_sirena_crew_leader"*

## Options (5)

1. Pay a bit extra to ensure we get the best.
2. Pay the dealer the money.
3. Obtain La Sirena.
4. Pay the fee.
5. Come back when we have the Latinum.

## Option 1 of 5: Pay a bit extra to ensure we get the best.

Button text key: `STH_synthetics.8.a`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_good"* is set

### Effects

- Gain Unity +30, Latinum -10
- Trigger event [STH_synthetics.9](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md) after 2 days
- Set country flag *"la_sirena_unlocked"*
- **The owner:**
  - **Create a new fleet:**
    - Name: La Sirena
    - **Settings:**
      - Spawn Debris: **yes**
- **The newly created fleet:**
  - Transfer ownership to: The root scope
  - **Create a new ship:**
    - Name: La Sirena
    - Design: La Sirena
  - Set fleet flag *"the_la_sirena"*
  - Apply modifier **"Dedicated Named Vessel"**
  - Apply modifier **"TNG2"**
  - **Set Location:**
    - **Target:** root.capital_scope
    - +50 Distance
    - Angle:
  - Set Leader: Event Target:La Sirena Crew Leader
- **The newly created ship:**
  - Set ship flag *"the_la_sirena"*
  - Remember this globally as target *"the_la_sirena"*

### Triggers events

- [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)

### Flags set

`la_sirena_unlocked`, `the_la_sirena`

## Option 2 of 5: Pay the dealer the money.

Button text key: `STH_synthetics.8.b`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_bad"* is set

### Effects

- Gain Latinum -50
- Trigger event [STH_synthetics.9](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md) after 2 days
- **The owner:**
  - **Create a new fleet:**
    - Name: La Sirena
    - **Settings:**
      - Spawn Debris: **yes**
- **The newly created fleet:**
  - Transfer ownership to: The root scope
  - **Create a new ship:**
    - Name: La Sirena
    - Design: La Sirena
  - Set fleet flag *"the_la_sirena"*
  - **Set Location:**
    - **Target:** root.capital_scope
    - +50 Distance
    - Angle:
  - Set Leader: Event Target:La Sirena Crew Leader
- **The newly created ship:**
  - Set ship flag *"the_la_sirena"*
  - Remember this globally as target *"the_la_sirena"*

### Triggers events

- [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)

### Flags set

`the_la_sirena`

## Option 3 of 5: Obtain La Sirena.

Button text key: `STH_synthetics.8.c`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_good"* is set
- Country flag *"la_sirena_shipyard"* is set

### Effects

- Trigger event [STH_synthetics.9](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md) after 2 days
- **The owner:**
  - **Create a new fleet:**
    - Name: La Sirena
    - **Settings:**
      - Spawn Debris: **yes**
- **The newly created fleet:**
  - Transfer ownership to: The root scope
  - **Create a new ship:**
    - Name: La Sirena
    - Design: La Sirena
  - **Set Location:**
    - **Target:** root.capital_scope
    - +50 Distance
    - Angle:
  - Set fleet flag *"the_la_sirena"*
  - Apply modifier **"Dedicated Named Vessel"**
  - Apply modifier **"TNG2"**
  - **Set Location:**
    - **Target:** root.capital_scope
    - +50 Distance
    - Angle:
  - Set Leader: Event Target:La Sirena Crew Leader
- **The newly created ship:**
  - Set ship flag *"the_la_sirena"*
  - Remember this globally as target *"the_la_sirena"*

### Triggers events

- [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)

### Flags set

`the_la_sirena`

## Option 4 of 5: Pay the fee.

Button text key: `STH_synthetics.8.d`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_bad"* is set
- Country flag *"la_sirena_shipyard"* is set

### Effects

- Small Fixed Latinum Cost: **yes**
- Trigger event [STH_synthetics.9](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md) after 2 days
- **The owner:**
  - **Create a new fleet:**
    - Name: La Sirena
    - **Settings:**
      - Spawn Debris: **yes**
- **The newly created fleet:**
  - Transfer ownership to: The root scope
  - **Create a new ship:**
    - Name: La Sirena
    - Design: La Sirena
  - Set fleet flag *"the_la_sirena"*
  - **Set Location:**
    - **Target:** root.capital_scope
    - +50 Distance
    - Angle:
  - Set Leader: Event Target:La Sirena Crew Leader
- **The newly created ship:**
  - Set ship flag *"the_la_sirena"*
  - Remember this globally as target *"the_la_sirena"*

### Triggers events

- [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)

### Flags set

`the_la_sirena`

## Option 5 of 5: Come back when we have the Latinum.

Button text key: `STH_synthetics.8.e`

### Effects

- Trigger event [STH_synthetics.8](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) after 2 days

### Triggers events

- [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`)

## Triggered By (3)

Events that fire this event:

- [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`) - via option 1 "Welcome to the team Doctor Asha."
- [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`) - via option 1 "The mission must continue."
- [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`) - via option 5 "Come back when we have the Latinum."

## Triggers (2)

Events this event fires:

- [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`) - from option 5
- [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`)
- depth 1: [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`)
- depth 1: [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`)
- depth 2: [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`) <- **this event**
- depth 3: [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) (`STH_synthetics.10`)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) (`STH_synthetics.11`)

## Flags set by this event

`la_sirena_recruited`, `la_sirena_unlocked`, `the_la_sirena`, `the_la_sirena_ongoing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
