# Interspecies Medical Exchange

- **Type:** Event
- **ID:** `STH_agency.5`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.5](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Interspecies Medical Exchange (text key `STH_agency.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_IME1` ([image](https://www.stnewhorizons.org/pictures/IME1.webp))
- **Source file:** `STH_agency_events.txt`

## Description

The \[IME_notifier.GetName\] administration has formally invited us to join the Interspecies Medical Exchange programme.

While the medical needs of most species are unique, there is logic in pooling resources to aid research.

Doctors from across the \[Root.GetName\] have recommended participation in the Interspecies Medical Exchange, to promote medical research and cross-species collaboration. While there are costs associated with maintaining the organisation, the benefits are likely to far outweigh them.

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Has Normal Events: **yes**
- **None of these:**
  - Country flag *"IME_member"* is set
  - Country flag *"consideringIME"* is set
  - Country flag *"invitedIME"* is set
  - Country flag *"recentIMECreateRequest"* is set
- **For any owned leader where:**
  - Is Medical Leader: **yes**
  - Leader Class: Scientist
- Target "interspecies medical exchange" exists
- Has Energy Credits: Amount: more than 99
- **For any country where:**
  - Country flag *"IME_member"* is set
  - Has communications with The root scope
  - **Not:** Is the same as The root scope

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - Set country flag *"recentIMECreateRequest"* (720 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"IME_member"* is set
    - Has communications with The root scope
  - Remember this as target *"IME_notifier"*
- Set country flag *"consideringIME"*
- Set country flag *"invitedIME"*
- Remember this as target *"consideringIME"*
- Establish Communications No Message: Event Target:Interspecies Medical Exchange

## Options (2)

1. Join the Interspecies Medical Exchange.
2. Now is not the time.

## Option 1 of 2: Join the Interspecies Medical Exchange.

Button text key: `STH_agency.5.a`

### Effects

- Small Fixed Energy Cost: **yes**
- Apply modifier **"Interspecies Medical Exchange"** for -1 days
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"IME_member"* is set
      - Has communications with Target "consideringIME"
    - Trigger event [STH_agency.8](https://www.stnewhorizons.org/ai/events/STH_agency.8.md)
  - Set country flag *"IME_member"*
  - Establish Communications No Message: Event Target:Interspecies Medical Exchange
  - Trigger event [STH_agency.50](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) after 7 days (random delay up to 3 days)

### Triggers events

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.8.md) (`STH_agency.8`)
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)

### Flags set

`IME_member`

## Option 2 of 2: Now is not the time.

Button text key: `STH_agency.5.b`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"consideringIME"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.8.md) (`STH_agency.8`) - from option 1
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)
- depth 10: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.5.md) (`STH_agency.5`) <- **this event**

## Flags set by this event

`consideringIME`, `IME_member`, `invitedIME`, `recentIMECreateRequest`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
