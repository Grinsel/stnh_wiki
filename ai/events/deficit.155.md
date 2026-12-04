# Consumerism Thwarted

- **Type:** Event
- **ID:** `deficit.155`
- **Listed in:** [Events > deficit](https://www.stnewhorizons.org/ai/events/groups/deficit.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.155](https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.155)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `deficit` (faction: generic, category: misc, 13 events)
- **Title:** Consumerism Thwarted (text key `deficit.155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_deficit` ([image](https://www.stnewhorizons.org/pictures/bankruptcy.webp))
- **Source file:** `situation_deficit_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The shortages of consumer goods have led to a precipitous drop in living standards within the \[Root.Owner.GetName\]. Voices of discontent are growing ever stronger, and urgent calls to action are increasingly widespread as it becomes clear that a total breakdown in supplies is only months away.

**Condition** (this text is used if):

- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

Shortages of consumer goods have led to a precipitous drop in living standards for the individualistic life forms living within the \[Root.Owner.GetName\]. Voices of discontent are growing ever stronger, as our logistics drones warn that a total breakdown in supplies is only months away.

**Condition** (this text is used if):

- **The owner:**
  - Is a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Ordered Pop Faction:**
    - **Where:**
      - Is Owner Ethic Pop Faction: **yes**
      - **Not:** Has active modifier **Loan Taken**
    - Order By: Trigger:Pop Amount
    - +0 Position
    - Remember this as target *"ruler_pop_faction"*

## Options (3)

1. We can borrow from our supporters.
2. Hard times are upon us. Institute rationing.
3. Everything is going according to plan.

## Option 1 of 3: We can borrow from our supporters.

Button text key: `deficit.100.A`

### Shows if

The option is only shown if:

- Target "ruler pop faction" exists

### Effects

- **The owner:**
  - Gain Supplies +25, Mult event_target:ruler_pop_faction.trigger:pop_amount
  - **Target "ruler pop faction":**
    - Apply modifier **"Loan Taken"** for 10 years

## Option 2 of 3: Hard times are upon us. Institute rationing.

Button text key: `deficit.155.A`

### Effects

- **The owner:**
  - Apply modifier **"Consumer Good Rationing"** for 10 years

## Option 3 of 3: Everything is going according to plan.

Button text key: `deficit.100.C`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
