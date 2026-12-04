# Caravan Fleet: The Racket Industrial Enterprise

- **Type:** Event
- **ID:** `cstorms.1835`
- **Listed in:** [Events > cstorms](https://www.stnewhorizons.org/ai/events/groups/cstorms.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=cstorms&selectedEvent=cstorms.1835](https://www.stnewhorizons.org/events.html?namespace=cstorms&selectedEvent=cstorms.1835)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `cstorms` (faction: generic, category: anomaly, 5 events)
- **Title:** Caravan Fleet: The Racket Industrial Enterprise (text key `cara_fleet3_main.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `cosmic_storms_events_1.txt`

## Description

Commiserations, \[this.GetSpeciesNamePlural\]! We chanced to see a big storm wreaking havoc in \[this.GetName\].

Of course, we were very sad to hear of the damage done there. We cried, indeed we cried! So please, allow us to help... with a special one time super deal!

We can provide gadgets, first class gadgets. Only the best from us! With these, when the next storm comes, you will be ready. So do we have a deal?

## Trigger Conditions

The event can only fire if:

- Target "caravaneer fleet3 country" exists

## Options (3)

1. We accept.
2. We accept.
3. Not interested.

## Option 1 of 3: We accept.

Button text key: `cstorms.1835.a`

### Shows if

The option is only shown if:

- **Not:** Has researched **Weather Forecasting**

### Effects

- **Inline Script:**
  - Script: Events
  - `resource_cost_with_allow = true`
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - +1500 Amount
- **Give Technology:**
  - Tech: Weather Forecasting

## Option 2 of 3: We accept.

Button text key: `cstorms.1835.a`

### Shows if

The option is only shown if:

- Has researched **Weather Forecasting**
- **Not:** Has researched **Weather Forecasting II**

### Effects

- **Inline Script:**
  - Script: Events
  - `resource_cost_with_allow = true`
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - +2000 Amount
- **Give Technology:**
  - Tech: Weather Forecasting II

## Option 3 of 3: Not interested.

Button text key: `cstorms.1835.b`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
