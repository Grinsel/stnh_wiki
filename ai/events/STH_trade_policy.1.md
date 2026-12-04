# STH_trade_policy.1

- **Type:** Event
- **ID:** `STH_trade_policy.1`
- **Listed in:** [Events > STH_trade_policy](https://www.stnewhorizons.org/ai/events/groups/sth-trade-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trade_policy&selectedEvent=STH_trade_policy.1](https://www.stnewhorizons.org/events.html?namespace=STH_trade_policy&selectedEvent=STH_trade_policy.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trade_policy` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_trade_policy_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"economic_policy_unlocked"* is set
- Has researched **Planetary Economic Forum**
- **Not:** Has **Gestalt Consciousness** ethic
- Is not an Assimilator
- **Not:** Country flag *"sth_trade_policy_conversion_451_migrated"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has policy: *"trade_conversion_consumer_goods"*
- **Then do:**
  - **Set Trade Conversions:**
    - +0.5 Trade
    - +0.25 Supplies
- **Otherwise, if:**
  - Has policy: *"trade_conversion_unity"*
- **Then do:**
  - **Set Trade Conversions:**
    - +0.5 Trade
    - +0.125 Unity
- **Otherwise, if:**
  - Has policy: *"trade_conversion_trade_league"*
- **Then do:**
  - **Set Trade Conversions:**
    - +0.5 Trade
    - +0.15 Energy Credits
    - +0.15 Supplies
    - +0.075 Unity
- **Otherwise, if:**
  - Has policy: *"trade_conversion_holy_covenant"*
- **Then do:**
  - **Set Trade Conversions:**
    - +0.5 Trade
    - +0.1875 Unity
- **Otherwise, if:**
  - Has policy: *"trade_conversion_mutual_aid"*
- **Then do:**
  - **Set Trade Conversions:**
    - +0.25 Trade
    - +0.2 Energy Credits
    - +0.2 Minerals
    - +0.2 Food
    - +0.075 Unity
- **Otherwise:**
  - **Set Trade Conversions:**
    - +0.5 Trade
    - +0.5 Energy Credits
- Set country flag *"sth_trade_policy_conversion_451_migrated"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_trade_policy_conversion_451_migrated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
